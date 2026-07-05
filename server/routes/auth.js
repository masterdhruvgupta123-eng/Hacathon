import express from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = express.Router()
const JWT_SECRET = process.env.JWT_SECRET || 'fitforge-secret-key-change-in-production'

// Google OAuth Login
router.post('/google', async (req, res) => {
  try {
    const { token } = req.body
    
    const { OAuth2Client } = require('google-auth-library')
    const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)
    
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID
    })
    
    const payload = ticket.getPayload()
    const { email, name, picture, sub: googleId } = payload
    
    let user = await User.findOne({ email })
    
    if (!user) {
      user = new User({
        googleId,
        email,
        name,
        avatar: picture,
        goals: ['general'],
        experience: 'beginner',
      })
      await user.save()
    }
    
    const jwtToken = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' })
    
    res.json({
      token: jwtToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        goals: user.goals,
        experience: user.experience,
        level: user.level,
        totalXP: user.totalXP,
        currentStreak: user.currentStreak,
        achievements: user.achievements,
      }
    })
  } catch (error) {
    console.error('Google auth error:', error)
    res.status(500).json({ message: 'Authentication failed' })
  }
})

// Register with Email/Password
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, goals, experience } = req.body
    
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' })
    }
    
    const user = new User({
      name,
      email,
      password,
      goals: goals || ['general'],
      experience: experience || 'beginner',
    })
    await user.save()
    
    const jwtToken = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' })
    
    res.status(201).json({
      token: jwtToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        goals: user.goals,
        experience: user.experience,
        level: user.level,
        totalXP: user.totalXP,
        currentStreak: user.currentStreak,
        achievements: user.achievements,
      }
    })
  } catch (error) {
    console.error('Register error:', error)
    res.status(500).json({ message: 'Registration failed' })
  }
})

// Login with Email/Password
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }
    
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }
    
    const jwtToken = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' })
    
    res.json({
      token: jwtToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        goals: user.goals,
        experience: user.experience,
        level: user.level,
        totalXP: user.totalXP,
        currentStreak: user.currentStreak,
        achievements: user.achievements,
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ message: 'Login failed' })
  }
})

// Middleware to verify JWT
export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) {
      return res.status(401).json({ message: 'No token provided' })
    }
    
    const decoded = jwt.verify(token, JWT_SECRET)
    const user = await User.findById(decoded.userId).select('-password')
    
    if (!user) {
      return res.status(401).json({ message: 'User not found' })
    }
    
    req.user = user
    next()
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' })
  }
}

export default router