const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export async function chatWithAI(message, conversationHistory = []) {
  const token = localStorage.getItem('fitforge_token')
  
  try {
    const response = await fetch(`${API_URL}/ai/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ message, conversationHistory }),
    })
    
    if (!response.ok) {
      throw new Error('AI service unavailable')
    }
    
    const data = await response.json()
    return data.response
  } catch (error) {
    console.error('AI Chat Error:', error)
    throw error
  }
}

export async function generateWorkoutPlan(userProfile) {
  const { goal, experience, workoutDays, duration, equipment } = userProfile
  
  const prompt = `Create a workout plan with these specifications:
  - Goal: ${goal}
  - Experience: ${experience}
  - Days per week: ${workoutDays}
  - Duration per session: ${duration} minutes
  - Equipment: ${equipment}
  
  Return a JSON object with this structure:
  {
    "name": "Plan Name",
    "weeklyWorkouts": [
      {
        "day": "Day Name",
        "exercises": [{ "name": "Exercise", "sets": 3, "reps": 10, "weight": 0 }]
      }
    ]
  }`

  const response = await chatWithAI(prompt)
  
  try {
    const jsonMatch = response.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
  } catch {
    console.log('Could not parse JSON from response')
  }
  
  return null
}

export function generateLocalPlan(responses) {
  const { goal, experience, workoutDays, duration, equipment } = responses
  
  const exercises = {
    chest: ['Bench Press', 'Push-ups', 'Dumbbell Fly', 'Cable Crossover'],
    back: ['Deadlift', 'Pull-ups', 'Bent Over Row', 'Lat Pulldown'],
    legs: ['Squat', 'Lunges', 'Leg Press', 'Romanian Deadlift', 'Calf Raises'],
    shoulders: ['Overhead Press', 'Lateral Raises', 'Face Pulls', 'Arnold Press'],
    arms: ['Bicep Curls', 'Tricep Dips', 'Hammer Curls', 'Skull Crushers'],
    core: ['Plank', 'Crunches', 'Russian Twists', 'Leg Raises'],
  }

  const muscleGroups = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core']
  
  const getExercises = (muscle, count = 4) => {
    const muscleExercises = exercises[muscle.toLowerCase()] || exercises.chest
    return muscleExercises.slice(0, count).map(name => ({
      name,
      sets: experience === 'beginner' ? 3 : 4,
      reps: experience === 'beginner' ? 12 : experience === 'intermediate' ? 10 : 8,
      weight: 0,
      rest: 60,
    }))
  }

  const getMuscleGroup = (dayIndex) => {
    return muscleGroups[dayIndex % muscleGroups.length]
  }

  let weeklyWorkouts = []
  const days = parseInt(workoutDays) || 4

  for (let i = 0; i < days; i++) {
    const muscle = getMuscleGroup(i)
    weeklyWorkouts.push({
      day: `${muscle} Day ${i + 1}`,
      muscles: [muscle],
      exercises: getExercises(muscle),
      estimatedDuration: duration || 45,
    })
  }

  const goalCalories = {
    weight_loss: 1800,
    muscle_gain: 2500,
    endurance: 2200,
    general: 2000,
  }

  return {
    name: `${goal.replace('_', ' ').toUpperCase()} POWER PLAN`,
    goal: goal || 'general',
    experience: experience || 'beginner',
    workoutDays: days,
    duration: duration || 45,
    equipment: equipment || 'gym',
    weeklyWorkouts,
    nutritionTargets: {
      calories: goalCalories[goal] || 2000,
      protein: goal === 'muscle_gain' ? 180 : 150,
      carbs: goal === 'muscle_gain' ? 280 : 200,
      fat: 70,
    },
    createdAt: new Date().toISOString(),
  }
}