import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import { Card, CardBody, StatCard, ActionCard } from '../components/ui/Card'
import { CircularProgress, LinearProgress, XPProgressBar } from '../components/common/ProgressRing'
import { format } from 'date-fns'

export default function Dashboard() {
  const { user } = useAuth()
  const { workoutLogs, mealLogs } = useApp()
  const [greeting, setGreeting] = useState('')

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting('Good Morning')
    else if (hour < 18) setGreeting('Good Afternoon')
    else setGreeting('Good Evening')
  }, [])

  const todayWorkouts = workoutLogs.filter(w => {
    const today = new Date()
    const workoutDate = new Date(w.date)
    return workoutDate.toDateString() === today.toDateString()
  })

  const todayMeals = mealLogs.filter(m => {
    const today = new Date()
    const mealDate = new Date(m.date)
    return mealDate.toDateString() === today.toDateString()
  })

  const todayCalories = todayMeals.reduce((sum, m) => sum + (m.calories || 0), 0)
  const dailyGoal = 2000
  const calorieProgress = Math.min(100, (todayCalories / dailyGoal) * 100)

  const weekWorkouts = workoutLogs.filter(w => {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return new Date(w.date) >= weekAgo
  })

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-heading font-bold text-3xl mb-2">
          {greeting}, {user?.name?.split(' ')[0] || 'Champ'}! 👋
        </h1>
        <p className="text-gray-500">
          {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon="🔥"
          label="Current Streak"
          value={`${user?.currentStreak || 0} days`}
          color="primary"
        />
        <StatCard
          icon="⭐"
          label="Total XP"
          value={user?.totalXP || 0}
          trend="+150"
          trendUp={true}
          color="accent"
        />
        <StatCard
          icon="💪"
          label="Workouts"
          value={workoutLogs.length}
          trend="+3"
          trendUp={true}
          color="success"
        />
        <StatCard
          icon="📊"
          label="Level"
          value={user?.level || 1}
          color="secondary"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardBody>
            <h2 className="font-heading font-bold text-xl mb-4">Today's Progress</h2>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex flex-col items-center">
                <CircularProgress
                  progress={calorieProgress}
                  size={140}
                  strokeWidth={12}
                  color="#FF6B35"
                />
                <p className="mt-4 font-heading font-bold text-center">
                  <span className="text-3xl">{todayCalories}</span>
                  <span className="text-gray-500"> / {dailyGoal} cal</span>
                </p>
                <p className="text-sm text-gray-500">Calories consumed</p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">Protein</span>
                    <span className="font-bold">{todayMeals.reduce((s, m) => s + (m.protein || 0), 0)}g</span>
                  </div>
                  <LinearProgress
                    progress={(todayMeals.reduce((s, m) => s + (m.protein || 0), 0) / 150) * 100}
                    color="#00B4D8"
                    height={10}
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">Carbs</span>
                    <span className="font-bold">{todayMeals.reduce((s, m) => s + (m.carbs || 0), 0)}g</span>
                  </div>
                  <LinearProgress
                    progress={(todayMeals.reduce((s, m) => s + (m.carbs || 0), 0) / 250) * 100}
                    color="#FFD60A"
                    height={10}
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">Fat</span>
                    <span className="font-bold">{todayMeals.reduce((s, m) => s + (m.fat || 0), 0)}g</span>
                  </div>
                  <LinearProgress
                    progress={(todayMeals.reduce((s, m) => s + (m.fat || 0), 0) / 65) * 100}
                    color="#FF006E"
                    height={10}
                  />
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h2 className="font-heading font-bold text-xl mb-4">Today's Activity</h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 rounded-neo bg-gray-50 border-2 border-black">
                <span className="text-3xl">💪</span>
                <div>
                  <p className="font-heading font-bold">{todayWorkouts.length}</p>
                  <p className="text-sm text-gray-500">Workouts</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-3 rounded-neo bg-gray-50 border-2 border-black">
                <span className="text-3xl">🍽️</span>
                <div>
                  <p className="font-heading font-bold">{todayMeals.length}</p>
                  <p className="text-sm text-gray-500">Meals logged</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-neo bg-gray-50 border-2 border-black">
                <span className="text-3xl">📅</span>
                <div>
                  <p className="font-heading font-bold">{weekWorkouts.length}</p>
                  <p className="text-sm text-gray-500">This week</p>
                </div>
              </div>
            </div>

            <XPProgressBar
              currentXP={user?.totalXP || 0}
              level={user?.level || 1}
              className="mt-6"
            />
          </CardBody>
        </Card>
      </div>

      <div>
        <h2 className="font-heading font-bold text-xl mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <ActionCard
            icon="🏃"
            title="Log Workout"
            description="Track your session"
            color="primary"
            onClick={() => window.location.href = '/workout'}
          />
          <ActionCard
            icon="🍎"
            title="Log Meal"
            description="Log your food"
            color="success"
            onClick={() => window.location.href = '/meal'}
          />
          <ActionCard
            icon="🤖"
            title="AI Coach"
            description="Get personalized advice"
            color="secondary"
            onClick={() => window.location.href = '/ai-chat'}
          />
          <ActionCard
            icon="📊"
            title="View Progress"
            description="Track your gains"
            color="accent"
            onClick={() => window.location.href = '/progress'}
          />
        </div>
      </div>

      {workoutLogs.length > 0 && (
        <Card>
          <CardBody>
            <h2 className="font-heading font-bold text-xl mb-4">Recent Workouts</h2>
            <div className="space-y-3">
              {workoutLogs.slice(0, 5).map((workout, index) => (
                <div
                  key={workout.id || index}
                  className="flex items-center justify-between p-3 rounded-neo bg-gray-50 border-2 border-black"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💪</span>
                    <div>
                      <p className="font-heading font-bold">{workout.name || 'Workout'}</p>
                      <p className="text-sm text-gray-500">
                        {format(new Date(workout.date), 'MMM d, h:mm a')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">+10 XP</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  )
}