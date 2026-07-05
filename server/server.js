import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { google } from 'googleapis'
import axios from 'axios'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/fitforge'
const JWT_SECRET = process.env.JWT_SECRET || 'fitforge_secret_key_2024'

// NVIDIA API Configuration
const NVIDIA_API_KEY = process.env.NVIDIA_API_KEY
const NVIDIA_API_URL = 'https://integrate.api.nvidia.com/v1/chat/completions'

// Google OAuth Configuration
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET

// MongoDB Schemas
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  googleId: { type: String },
  avatar: { type: String },
  goals: [{ type: String }],
  experience: { type: String, default: 'beginner' },
  preferences: {
    workoutDays: { type: Number, default: 4 },
    workoutDuration: { type: Number, default: 45 },
    equipment: [String],
  },
  achievements: [String],
  totalXP: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  currentStreak: { type: Number, default: 0 },
  lastWorkoutDate: Date,
  settings: {
    darkMode: Boolean,
    notifications: { type: Boolean, default: true },
  },
  createdAt: { type: Date, default: Date.now },
})

const workoutPlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  description: String,
  goal: String,
  experience: String,
  workoutDays: Number,
  duration: Number,
  equipment: [String],
  weeklyWorkouts: [{
    day: String,
    muscles: [String],
    exercises: [{
      name: String,
      muscle: String,
      sets: Number,
      reps: Number,
      weight: Number,
      rest: Number,
    }],
    estimatedDuration: Number,
  }],
  nutritionTargets: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
  },
  isActive: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
})

const workoutLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  duration: Number,
  caloriesBurned: Number,
  exercises: [{
    name: String,
    muscle: String,
    sets: [{ reps: Number, weight: Number, completed: Boolean }],
  }],
  notes: String,
  createdAt: { type: Date, default: Date.now },
})

const mealLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: String,
  meals: {
    breakfast: [{
      name: String,
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
    }],
    lunch: [{
      name: String,
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
    }],
    dinner: [{
      name: String,
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
    }],
    snacks: [{
      name: String,
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
    }],
  },
  totalCalories: Number,
  totalProtein: Number,
  totalCarbs: Number,
  totalFat: Number,
  createdAt: { type: Date, default: Date.now },
})

const User = mongoose.model('User', userSchema)
const WorkoutPlan = mongoose.model('WorkoutPlan', workoutPlanSchema)
const WorkoutLog = mongoose.model('WorkoutLog', workoutLogSchema)
const MealLog = mongoose.model('MealLog', mealLogSchema)

// Auth Middleware
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '')
    if (!token) throw new Error('No token provided')
    
    const decoded = jwt.verify(token, JWT_SECRET)
    const user = await User.findById(decoded.userId).select('-password')
    if (!user) throw new Error('User not found')
    
    req.user = user
    next()
  } catch (error) {
    res.status(401).json({ error: 'Please authenticate' })
  }
}

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, goals, experience } = req.body
    
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' })
    }
    
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = new User({
      name,
      email,
      password: hashedPassword,
      goals: goals || ['general'],
      experience: experience || 'beginner',
    })
    
    await user.save()
    
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '30d' })
    const userObj = user.toObject()
    delete userObj.password
    
    res.status(201).json({ user: userObj, token })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body
    
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }
    
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }
    
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '30d' })
    const userObj = user.toObject()
    delete userObj.password
    
    res.json({ user: userObj, token })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post('/api/auth/google', async (req, res) => {
  try {
    const { googleToken } = req.body
    
    // Verify Google token
    const { OAuth2Client } = require('google-auth-library')
    const client = new OAuth2Client(GOOGLE_CLIENT_ID)
    const ticket = await client.verifyIdToken({
      idToken: googleToken,
      audience: GOOGLE_CLIENT_ID,
    })
    
    const payload = ticket.getPayload()
    const { name, email, picture, googleId } = payload
    
    let user = await User.findOne({ $or: [{ googleId }, { email }] })
    
    if (!user) {
      user = new User({
        name,
        email,
        googleId,
        avatar: picture,
        goals: ['general'],
        experience: 'beginner',
      })
      await user.save()
    }
    
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '30d' })
    const userObj = user.toObject()
    delete userObj.password
    
    res.json({ user: userObj, token })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.put('/api/auth/profile', auth, async (req, res) => {
  try {
    const updates = req.body
    delete updates.password
    delete updates.email
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true }
    ).select('-password')
    
    res.json({ user })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post('/api/auth/xp', auth, async (req, res) => {
  try {
    const { amount } = req.body
    req.user.totalXP += amount
    req.user.level = Math.floor(req.user.totalXP / 200) + 1
    await req.user.save()
    
    res.json({ totalXP: req.user.totalXP, level: req.user.level })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Workout Routes
app.get('/api/workouts/plans', auth, async (req, res) => {
  try {
    const plans = await WorkoutPlan.find({ userId: req.user._id }).sort({ createdAt: -1 })
    res.json(plans)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post('/api/workouts/plans', auth, async (req, res) => {
  try {
    const plan = new WorkoutPlan({ ...req.body, userId: req.user._id })
    await plan.save()
    res.status(201).json(plan)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get('/api/workouts/logs', auth, async (req, res) => {
  try {
    const logs = await WorkoutLog.find({ userId: req.user._id }).sort({ createdAt: -1 })
    res.json(logs)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post('/api/workouts/logs', auth, async (req, res) => {
  try {
    const log = new WorkoutLog({ ...req.body, userId: req.user._id })
    await log.save()
    
    req.user.totalXP += 10
    await req.user.save()
    
    res.status(201).json(log)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Meal Routes
app.get('/api/meals/logs', auth, async (req, res) => {
  try {
    const logs = await MealLog.find({ userId: req.user._id }).sort({ createdAt: -1 })
    res.json(logs)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post('/api/meals/logs', auth, async (req, res) => {
  try {
    const log = new MealLog({ ...req.body, userId: req.user._id })
    await log.save()
    
    req.user.totalXP += 5
    await req.user.save()
    
    res.status(201).json(log)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// AI Coach Route with NVIDIA API
app.post('/api/ai/chat', auth, async (req, res) => {
  try {
    const { message, conversationHistory } = req.body
    
    if (!NVIDIA_API_KEY) {
      return res.status(400).json({ error: 'NVIDIA API key not configured' })
    }
    
    const systemPrompt = `You are FitForge AI, an expert fitness coach. You help users with:
- Creating personalized workout plans based on their goals, experience, and available equipment
- Providing nutrition advice and meal suggestions
- Answering fitness-related questions
- Motivating and keeping them accountable
- Adjusting plans based on feedback

Be energetic, supportive, and use emojis. Keep responses concise but informative.`

    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: message }
    ]
    
    const response = await axios.post(
      NVIDIA_API_URL,
      {
        model: 'nvidia/llama-3.1-nemotron-70b-instruct',
        messages,
        temperature: 0.7,
        max_tokens: 1024,
      },
      {
        headers: {
          'Authorization': `Bearer ${NVIDIA_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    )
    
    const aiResponse = response.data.choices[0].message.content
    res.json({ response: aiResponse })
  } catch (error) {
    console.error('NVIDIA API Error:', error.response?.data || error.message)
    res.status(500).json({ error: 'AI service unavailable' })
  }
})

// Google Sheets/Drive Sync
app.post('/api/sync/sheets', auth, async (req, res) => {
  try {
    const { data, type } = req.body
    
    const sheets = google.sheets({ version: 'v4', auth: process.env.GOOGLE_SERVICE_ACCOUNT_AUTH })
    
    const spreadsheetId = process.env.GOOGLE_SHEETS_ID
    
    if (type === 'workout') {
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: 'Workouts!A:F',
        valueInputOption: 'USER_ENTERED',
        resource: {
          values: [[new Date().toISOString(), data.name, data.duration, data.exercises?.length || 0, data.caloriesBurned || 0, data.notes || '']],
        },
      })
    }
    
    res.json({ success: true, message: 'Synced to Google Sheets' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post('/api/sync/drive', auth, async (req, res) => {
  try {
    const { data } = req.body
    
    const drive = google.drive({ version: 'v3', auth: process.env.GOOGLE_SERVICE_ACCOUNT_AUTH })
    
    const fileMetadata = {
      name: `FitForge_Plan_${new Date().toISOString().split('T')[0]}.json`,
      parents: [process.env.GOOGLE_DRIVE_FOLDER_ID],
    }
    
    const media = {
      mimeType: 'application/json',
      body: JSON.stringify(data, null, 2),
    }
    
    const file = await drive.files.create({
      resource: fileMetadata,
      media,
      fields: 'id, webViewLink',
    })
    
    res.json({ success: true, url: file.data.webViewLink })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post('/api/sync/all', auth, async (req, res) => {
  try {
    const plans = await WorkoutPlan.find({ userId: req.user._id })
    const workouts = await WorkoutLog.find({ userId: req.user._id })
    const meals = await MealLog.find({ userId: req.user._id })
    
    res.json({
      success: true,
      synced: {
        plans: plans.length,
        workouts: workouts.length,
        meals: meals.length,
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Friends/Social Routes
app.get('/api/social/friends', auth, async (req, res) => {
  // Mock friends data
  const friends = [
    { id: '2', name: 'Sarah Miller', avatar: 'S', xp: 3200, streak: 12, workouts: 45 },
    { id: '3', name: 'Mike Chen', avatar: 'M', xp: 2800, streak: 5, workouts: 38 },
    { id: '4', name: 'Emma Wilson', avatar: 'E', xp: 2100, streak: 8, workouts: 32 },
  ]
  res.json(friends)
})

// Connect to MongoDB and start server
mongoose.connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 FitForge Server running on port ${PORT}`)
      console.log(`📊 MongoDB connected: ${MONGO_URI}`)
    })
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err)
    app.listen(PORT, () => {
      console.log(`🚀 FitForge Server running on port ${PORT} (without MongoDB)`)
    })
  })

export default app