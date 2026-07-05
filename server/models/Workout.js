import mongoose from 'mongoose'

const exerciseSchema = new mongoose.Schema({
  name: String,
  muscle: String,
  sets: Number,
  reps: Number,
  weight: Number,
  rest: Number,
  completed: Boolean,
  completedSets: [{
    reps: Number,
    weight: Number,
    timestamp: Date,
  }],
})

const workoutLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  exercises: [exerciseSchema],
  duration: Number,
  caloriesBurned: Number,
  notes: String,
  status: { type: String, enum: ['planned', 'in_progress', 'completed'], default: 'completed' },
}, { timestamps: true })

export const WorkoutLog = mongoose.model('WorkoutLog', workoutLogSchema)

const workoutPlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  description: String,
  goal: String,
  experience: String,
  workoutDays: Number,
  duration: Number,
  equipment: [String],
  weeklyWorkouts: [{
    day: String,
    muscles: [String],
    exercises: [exerciseSchema],
    estimatedDuration: Number,
  }],
  nutritionTargets: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
  },
  isActive: { type: Boolean, default: false },
  googleSheetId: String,
}, { timestamps: true })

export const WorkoutPlan = mongoose.model('WorkoutPlan', workoutPlanSchema)