import mongoose from 'mongoose'

const foodItemSchema = new mongoose.Schema({
  name: String,
  calories: Number,
  protein: Number,
  carbs: Number,
  fat: Number,
  servingSize: String,
})

const mealLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required }, // YYYY-MM-DD format
  meals: {
    breakfast: [foodItemSchema],
    lunch: [foodItemSchema],
    dinner: [foodItemSchema],
    snacks: [foodItemSchema],
  },
  totalCalories: Number,
  totalProtein: Number,
  totalCarbs: Number,
  totalFat: Number,
}, { timestamps: true })

export const MealLog = mongoose.model('MealLog', mealLogSchema)

const dailyGoalsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  calories: { type: Number, default: 2000 },
  protein: { type: Number, default: 150 },
  carbs: { type: Number, default: 200 },
  fat: { type: Number, default: 70 },
})

export const DailyGoals = mongoose.model('DailyGoals', dailyGoalsSchema)