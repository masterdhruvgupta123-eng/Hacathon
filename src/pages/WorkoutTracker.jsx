import { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Input, NumberStepper, Select } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'

const workoutTypes = [
  { value: 'strength', label: 'Strength Training' },
  { value: 'cardio', label: 'Cardio' },
  { value: 'hiit', label: 'HIIT' },
  { value: 'flexibility', label: 'Flexibility' },
  { value: 'sports', label: 'Sports' },
]

const commonExercises = {
  strength: ['Bench Press', 'Squat', 'Deadlift', 'Pull-ups', 'Shoulder Press', 'Rows'],
  cardio: ['Running', 'Cycling', 'Swimming', 'Jump Rope', 'Rowing', 'Stair Climber'],
  hiit: ['Burpees', 'Mountain Climbers', 'Box Jumps', 'Battle Ropes', 'Kettlebell Swings'],
  flexibility: ['Yoga', 'Stretching', 'Pilates', 'Foam Rolling'],
  sports: ['Basketball', 'Tennis', 'Soccer', 'Football', 'Volleyball'],
}

export default function WorkoutTracker() {
  const { workoutLogs, logWorkout } = useApp()
  const [showLogModal, setShowLogModal] = useState(false)
  const [workoutType, setWorkoutType] = useState('strength')
  const [exercises, setExercises] = useState([
    { name: '', sets: 3, reps: 10, weight: 0, duration: 0 }
  ])
  const [workoutName, setWorkoutName] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)

  const addExercise = () => {
    setExercises([...exercises, { name: '', sets: 3, reps: 10, weight: 0, duration: 0 }])
  }

  const updateExercise = (index, field, value) => {
    const updated = [...exercises]
    updated[index][field] = value
    setExercises(updated)
  }

  const removeExercise = (index) => {
    if (exercises.length > 1) {
      setExercises(exercises.filter((_, i) => i !== index))
    }
  }

  const handleLogWorkout = async () => {
    if (!workoutName.trim()) {
      alert('Please enter a workout name')
      return
    }

    const validExercises = exercises.filter(e => e.name.trim())
    if (validExercises.length === 0) {
      alert('Please add at least one exercise')
      return
    }

    setLoading(true)
    try {
      await logWorkout({
        name: workoutName,
        type: workoutType,
        exercises: validExercises,
        notes,
        duration: validExercises.reduce((sum, e) => sum + (e.duration || 30), 0),
      })
      
      setShowLogModal(false)
      setWorkoutName('')
      setExercises([{ name: '', sets: 3, reps: 10, weight: 0, duration: 0 }])
      setNotes('')
    } finally {
      setLoading(false)
    }
  }

  const totalWorkouts = workoutLogs.length
  const thisWeekWorkouts = workoutLogs.filter(w => {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return new Date(w.date) >= weekAgo
  }).length

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-start"
      >
        <div>
          <h1 className="font-heading font-bold text-3xl mb-2">Workout Tracker</h1>
          <p className="text-gray-500">
            {totalWorkouts} workouts logged • {thisWeekWorkouts} this week
          </p>
        </div>
        <Button onClick={() => setShowLogModal(true)} icon="➕">
          Log Workout
        </Button>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">💪</span>
            <p className="font-heading font-bold text-3xl">{totalWorkouts}</p>
            <p className="text-sm text-gray-500">Total Workouts</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">🔥</span>
            <p className="font-heading font-bold text-3xl">{thisWeekWorkouts}</p>
            <p className="text-sm text-gray-500">This Week</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">⏱️</span>
            <p className="font-heading font-bold text-3xl">
              {workoutLogs.reduce((sum, w) => sum + (w.duration || 45), 0)}
            </p>
            <p className="text-sm text-gray-500">Total Minutes</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">🏆</span>
            <p className="font-heading font-bold text-3xl">
              {workoutLogs.filter(w => w.type === 'strength').length}
            </p>
            <p className="text-sm text-gray-500">Strength Sessions</p>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h2 className="font-heading font-bold text-xl">Recent Workouts</h2>
        </CardHeader>
        <CardBody>
          {workoutLogs.length === 0 ? (
            <div className="text-center py-8">
              <span className="text-6xl mb-4 block">🏋️</span>
              <p className="text-gray-500 mb-4">No workouts logged yet</p>
              <Button onClick={() => setShowLogModal(true)}>Log Your First Workout</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {workoutLogs.slice(0, 10).map((workout, index) => (
                <div
                  key={workout.id || index}
                  className="p-4 rounded-neo bg-gray-50 border-3 border-black"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-heading font-bold text-lg">{workout.name}</h3>
                      <p className="text-sm text-gray-500">
                        {new Date(workout.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-bold">
                      +10 XP
                    </span>
                  </div>
                  {workout.exercises && workout.exercises.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {workout.exercises.slice(0, 5).map((ex, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 rounded bg-white border-2 border-black text-sm"
                        >
                          {ex.name}
                        </span>
                      ))}
                      {workout.exercises.length > 5 && (
                        <span className="text-sm text-gray-500">
                          +{workout.exercises.length - 5} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      <Modal
        isOpen={showLogModal}
        onClose={() => setShowLogModal(false)}
        title="Log New Workout"
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Workout Name"
            value={workoutName}
            onChange={(e) => setWorkoutName(e.target.value)}
            placeholder="e.g., Upper Body Day"
            icon="💪"
          />

          <Select
            label="Workout Type"
            value={workoutType}
            onChange={(e) => setWorkoutType(e.target.value)}
            options={workoutTypes}
          />

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="font-heading font-bold">Exercises</label>
              <button
                type="button"
                onClick={addExercise}
                className="text-sm text-primary font-bold hover:underline"
              >
                + Add Exercise
              </button>
            </div>

            {exercises.map((exercise, index) => (
              <div
                key={index}
                className="p-4 rounded-neo bg-gray-50 border-2 border-black"
              >
                <div className="flex justify-between mb-3">
                  <span className="font-heading font-bold">Exercise {index + 1}</span>
                  {exercises.length > 1 && (
                    <button
                      onClick={() => removeExercise(index)}
                      className="text-error text-sm hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="mb-3">
                  <input
                    type="text"
                    value={exercise.name}
                    onChange={(e) => updateExercise(index, 'name', e.target.value)}
                    placeholder="Exercise name"
                    list={`exercises-${index}`}
                    className="w-full px-3 py-2 rounded-neo border-2 border-black"
                  />
                  <datalist id={`exercises-${index}`}>
                    {commonExercises[workoutType]?.map((ex) => (
                      <option key={ex} value={ex} />
                    ))}
                  </datalist>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <NumberStepper
                    label="Sets"
                    value={exercise.sets}
                    onChange={(val) => updateExercise(index, 'sets', val)}
                    min={1}
                    max={10}
                  />
                  <NumberStepper
                    label="Reps"
                    value={exercise.reps}
                    onChange={(val) => updateExercise(index, 'reps', val)}
                    min={1}
                    max={50}
                  />
                  <NumberStepper
                    label="Weight (lbs)"
                    value={exercise.weight}
                    onChange={(val) => updateExercise(index, 'weight', val)}
                    min={0}
                    max={500}
                    step={5}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mb-4">
            <label className="block font-heading font-bold text-sm mb-2">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did it feel? Any observations?"
              className="w-full px-4 py-3 rounded-neo border-3 border-black
                       focus:outline-none focus:ring-4 focus:ring-primary/30 resize-none"
              rows={3}
            />
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowLogModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleLogWorkout} loading={loading} className="flex-1">
              Log Workout
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}