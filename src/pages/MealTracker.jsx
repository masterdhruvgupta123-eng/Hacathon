import { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Input, NumberStepper, Select } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'

const mealTypes = [
  { value: 'breakfast', label: '🌅 Breakfast' },
  { value: 'lunch', label: '☀️ Lunch' },
  { value: 'dinner', label: '🌙 Dinner' },
  { value: 'snack', label: '🍎 Snack' },
  { value: 'pre_workout', label: '💪 Pre-Workout' },
  { value: 'post_workout', label: '🔥 Post-Workout' },
]

const quickFoods = [
  { name: 'Grilled Chicken Breast (6oz)', calories: 280, protein: 53, carbs: 0, fat: 6 },
  { name: 'Brown Rice (1 cup)', calories: 216, protein: 5, carbs: 45, fat: 2 },
  { name: 'Broccoli (1 cup)', calories: 55, protein: 4, carbs: 11, fat: 0 },
  { name: 'Salmon (6oz)', calories: 360, protein: 34, carbs: 0, fat: 24 },
  { name: 'Eggs (2 large)', calories: 156, protein: 12, carbs: 1, fat: 10 },
  { name: 'Greek Yogurt (1 cup)', calories: 130, protein: 22, carbs: 8, fat: 0 },
  { name: 'Oatmeal (1 cup)', calories: 150, protein: 5, carbs: 27, fat: 3 },
  { name: 'Banana', calories: 105, protein: 1, carbs: 27, fat: 0 },
  { name: 'Almonds (1oz)', calories: 164, protein: 6, carbs: 6, fat: 14 },
  { name: 'Whey Protein Shake', calories: 120, protein: 24, carbs: 3, fat: 1 },
]

export default function MealTracker() {
  const { mealLogs, logMeal } = useApp()
  const [showLogModal, setShowLogModal] = useState(false)
  const [mealType, setMealType] = useState('lunch')
  const [foodName, setFoodName] = useState('')
  const [meals, setMeals] = useState([{ name: '', calories: 0, protein: 0, carbs: 0, fat: 0 }])
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)

  const addMeal = () => {
    setMeals([...meals, { name: '', calories: 0, protein: 0, carbs: 0, fat: 0 }])
  }

  const updateMeal = (index, field, value) => {
    const updated = [...meals]
    updated[index][field] = value
    setMeals(updated)
  }

  const removeMeal = (index) => {
    if (meals.length > 1) {
      setMeals(meals.filter((_, i) => i !== index))
    }
  }

  const handleQuickAdd = (food) => {
    const newMeal = { name: food.name, calories: food.calories, protein: food.protein, carbs: food.carbs, fat: food.fat }
    if (meals[0].name === '') {
      setMeals([newMeal])
      setFoodName(food.name)
    } else {
      setMeals([...meals, newMeal])
    }
  }

  const handleLogMeal = async () => {
    const validMeals = meals.filter(m => m.name.trim())
    if (validMeals.length === 0) {
      alert('Please add at least one food item')
      return
    }

    const totalCalories = validMeals.reduce((sum, m) => sum + (m.calories || 0), 0)
    const totalProtein = validMeals.reduce((sum, m) => sum + (m.protein || 0), 0)
    const totalCarbs = validMeals.reduce((sum, m) => sum + (m.carbs || 0), 0)
    const totalFat = validMeals.reduce((sum, m) => sum + (m.fat || 0), 0)

    setLoading(true)
    try {
      await logMeal({
        type: mealType,
        meals: validMeals,
        calories: totalCalories,
        protein: totalProtein,
        carbs: totalCarbs,
        fat: totalFat,
        notes,
      })
      
      setShowLogModal(false)
      setMeals([{ name: '', calories: 0, protein: 0, carbs: 0, fat: 0 }])
      setFoodName('')
      setNotes('')
    } finally {
      setLoading(false)
    }
  }

  const todayMeals = mealLogs.filter(m => {
    const today = new Date()
    const mealDate = new Date(m.date)
    return mealDate.toDateString() === today.toDateString()
  })

  const totalCaloriesToday = todayMeals.reduce((sum, m) => sum + (m.calories || 0), 0)
  const totalProteinToday = todayMeals.reduce((sum, m) => sum + (m.protein || 0), 0)
  const calorieGoal = 2200

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-start"
      >
        <div>
          <h1 className="font-heading font-bold text-3xl mb-2">Meal Tracker</h1>
          <p className="text-gray-500">
            {todayMeals.length} meals logged today • {totalCaloriesToday} / {calorieGoal} cal
          </p>
        </div>
        <Button onClick={() => setShowLogModal(true)} icon="➕">
          Log Meal
        </Button>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">🔥</span>
            <p className="font-heading font-bold text-3xl">{totalCaloriesToday}</p>
            <p className="text-sm text-gray-500">Calories Today</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">💪</span>
            <p className="font-heading font-bold text-3xl">{totalProteinToday}g</p>
            <p className="text-sm text-gray-500">Protein Today</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">🍎</span>
            <p className="font-heading font-bold text-3xl">{todayMeals.length}</p>
            <p className="text-sm text-gray-500">Meals Logged</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">📊</span>
            <p className="font-heading font-bold text-3xl">
              {Math.round((totalCaloriesToday / calorieGoal) * 100)}%
            </p>
            <p className="text-sm text-gray-500">Daily Goal</p>
          </CardBody>
        </Card>
      </div>

      {totalCaloriesToday < calorieGoal && (
        <Card className="bg-accent-yellow/10 border-accent-yellow">
          <CardBody className="flex items-center gap-4">
            <span className="text-4xl">🎯</span>
            <div>
              <p className="font-heading font-bold">Daily Calorie Goal</p>
              <p className="text-sm text-gray-600">
                {calorieGoal - totalCaloriesToday} calories remaining
              </p>
            </div>
            <div className="ml-auto">
              <div className="w-32 h-3 rounded-full bg-gray-200 overflow-hidden border-2 border-black">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${Math.min(100, (totalCaloriesToday / calorieGoal) * 100)}%` }}
                />
              </div>
            </div>
          </CardBody>
        </Card>
      )}

      <Card>
        <CardHeader>
          <h2 className="font-heading font-bold text-xl">Today's Meals</h2>
        </CardHeader>
        <CardBody>
          {todayMeals.length === 0 ? (
            <div className="text-center py-8">
              <span className="text-6xl mb-4 block">🍽️</span>
              <p className="text-gray-500 mb-4">No meals logged yet today</p>
              <Button onClick={() => setShowLogModal(true)}>Log Your First Meal</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {todayMeals.map((meal, index) => (
                <div
                  key={meal.id || index}
                  className="p-4 rounded-neo bg-gray-50 border-3 border-black"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="inline-block px-2 py-1 rounded bg-secondary/20 text-secondary text-xs font-bold mb-2">
                        {meal.type?.toUpperCase()}
                      </span>
                      <h3 className="font-heading font-bold">
                        {meal.meals?.map(m => m.name).join(', ') || 'Meal'}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {new Date(meal.date).toLocaleTimeString('en-US', {
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-heading font-bold text-2xl text-primary">{meal.calories}</p>
                      <p className="text-sm text-gray-500">calories</p>
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <span className="text-gray-500">
                      <strong>P:</strong> {meal.protein || 0}g
                    </span>
                    <span className="text-gray-500">
                      <strong>C:</strong> {meal.carbs || 0}g
                    </span>
                    <span className="text-gray-500">
                      <strong>F:</strong> {meal.fat || 0}g
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      <Modal
        isOpen={showLogModal}
        onClose={() => setShowLogModal(false)}
        title="Log Meal"
        size="lg"
      >
        <div className="space-y-4">
          <Select
            label="Meal Type"
            value={mealType}
            onChange={(e) => setMealType(e.target.value)}
            options={mealTypes}
          />

          <div>
            <label className="block font-heading font-bold text-sm mb-2">Quick Add</label>
            <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto mb-4">
              {quickFoods.map((food, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAdd(food)}
                  className="text-left p-2 rounded-neo border-2 border-black bg-gray-50
                           hover:bg-gray-100 text-sm transition-all"
                >
                  <p className="font-medium truncate">{food.name}</p>
                  <p className="text-xs text-gray-500">{food.calories} cal • {food.protein}g protein</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="font-heading font-bold">Food Items</label>
              <button
                type="button"
                onClick={addMeal}
                className="text-sm text-primary font-bold hover:underline"
              >
                + Add Item
              </button>
            </div>

            {meals.map((meal, index) => (
              <div
                key={index}
                className="p-4 rounded-neo bg-gray-50 border-2 border-black"
              >
                <div className="flex justify-between mb-3">
                  <span className="font-heading font-bold">Item {index + 1}</span>
                  {meals.length > 1 && (
                    <button
                      onClick={() => removeMeal(index)}
                      className="text-error text-sm hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="mb-3">
                  <input
                    type="text"
                    value={meal.name}
                    onChange={(e) => updateMeal(index, 'name', e.target.value)}
                    placeholder="Food name"
                    className="w-full px-3 py-2 rounded-neo border-2 border-black"
                  />
                </div>

                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <label className="text-xs text-gray-500">Calories</label>
                    <input
                      type="number"
                      value={meal.calories || ''}
                      onChange={(e) => updateMeal(index, 'calories', parseInt(e.target.value) || 0)}
                      className="w-full px-2 py-1 rounded border-2 border-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Protein</label>
                    <input
                      type="number"
                      value={meal.protein || ''}
                      onChange={(e) => updateMeal(index, 'protein', parseInt(e.target.value) || 0)}
                      className="w-full px-2 py-1 rounded border-2 border-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Carbs</label>
                    <input
                      type="number"
                      value={meal.carbs || ''}
                      onChange={(e) => updateMeal(index, 'carbs', parseInt(e.target.value) || 0)}
                      className="w-full px-2 py-1 rounded border-2 border-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Fat</label>
                    <input
                      type="number"
                      value={meal.fat || ''}
                      onChange={(e) => updateMeal(index, 'fat', parseInt(e.target.value) || 0)}
                      className="w-full px-2 py-1 rounded border-2 border-black"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mb-4">
            <label className="block font-heading font-bold text-sm mb-2">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any notes about this meal?"
              className="w-full px-4 py-3 rounded-neo border-3 border-black
                       focus:outline-none focus:ring-4 focus:ring-primary/30 resize-none"
              rows={2}
            />
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowLogModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleLogMeal} loading={loading} className="flex-1">
              Log Meal (+5 XP)
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}