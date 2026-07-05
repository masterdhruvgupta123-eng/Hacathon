import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
  googleId: { type: String, sparse: true },
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  password: { type: String }, // For email auth (optional)
  avatar: { type: String },
  goals: [{ type: String }],
  experience: { type: String, enum: ['beginner', 'intermediate', 'advanced'] },
  preferences: {
    workoutDays: { type: Number, default: 4 },
    workoutDuration: { type: Number, default: 45 },
    equipment: [String],
  },
  totalXP: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  currentStreak: { type: Number, default: 0 },
  lastWorkoutDate: Date,
  achievements: [String],
  settings: {
    darkMode: { type: Boolean, default: false },
    notifications: { type: Boolean, default: true },
  },
  googleAccessToken: String,
  googleRefreshToken: String,
  nvidiaApiKey: String,
  createdAt: { type: Date, default: Date.now },
})

userSchema.pre('save', async function(next) {
  if (this.password && this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10)
  }
  next()
})

userSchema.methods.comparePassword = async function(candidatePassword) {
  if (!this.password) return false
  return bcrypt.compare(candidatePassword, this.password)
}

export default mongoose.model('User', userSchema)