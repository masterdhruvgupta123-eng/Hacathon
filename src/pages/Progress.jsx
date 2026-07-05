import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Select } from '../components/ui/Input'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

const COLORS = ['#FF6B35', '#00B4D8', '#FFD60A', '#FF006E', '#06D6A0']

export default function Progress() {
  const { workoutLogs, mealLogs } = useApp()
  const [timeRange, setTimeRange] = useState('30')

  const filteredWorkouts = useMemo(() => {
    const daysAgo = parseInt(timeRange)
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - daysAgo)
    return workoutLogs.filter(w => new Date(w.date) >= cutoff)
  }, [workoutLogs, timeRange])

  const filteredMeals = useMemo(() => {
    const daysAgo = parseInt(timeRange)
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - daysAgo)
    return mealLogs.filter(m => new Date(m.date) >= cutoff)
  }, [mealLogs, timeRange])

  const workoutChartData = useMemo(() => {
    const grouped = {}
    filteredWorkouts.forEach(workout => {
      const date = new Date(workout.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      if (!grouped[date]) grouped[date] = 0
      grouped[date]++
    })
    return Object.entries(grouped).map(([date, count]) => ({ date, workouts: count }))
  }, [filteredWorkouts])

  const nutritionChartData = useMemo(() => {
    const grouped = {}
    filteredMeals.forEach(meal => {
      const date = new Date(meal.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      if (!grouped[date]) grouped[date] = { calories: 0, protein: 0 }
      grouped[date].calories += meal.calories || 0
      grouped[date].protein += meal.protein || 0
    })
    return Object.entries(grouped).map(([date, data]) => ({
      date,
      calories: data.calories,
      protein: data.protein,
    }))
  }, [filteredMeals])

  const weeklyMacros = useMemo(() => {
    const totals = filteredMeals.reduce(
      (acc, meal) => ({
        protein: acc.protein + (meal.protein || 0),
        carbs: acc.carbs + (meal.carbs || 0),
        fat: acc.fat + (meal.fat || 0),
      }),
      { protein: 0, carbs: 0, fat: 0 }
    )
    return [
      { name: 'Protein', value: totals.protein, color: '#00B4D8' },
      { name: 'Carbs', value: totals.carbs, color: '#FFD60A' },
      { name: 'Fat', value: totals.fat, color: '#FF006E' },
    ]
  }, [filteredMeals])

  const workoutTypeData = useMemo(() => {
    const grouped = {}
    filteredWorkouts.forEach(workout => {
      const type = workout.type || 'other'
      if (!grouped[type]) grouped[type] = 0
      grouped[type]++
    })
    return Object.entries(grouped).map(([name, value]) => ({ name, value }))
  }, [filteredWorkouts])

  const totalWorkouts = filteredWorkouts.length
  const totalMinutes = filteredWorkouts.reduce((sum, w) => sum + (w.duration || 45), 0)
  const avgCalories = filteredMeals.length > 0
    ? Math.round(filteredMeals.reduce((sum, m) => sum + (m.calories || 0), 0) / filteredMeals.length)
    : 0
  const avgProtein = filteredMeals.length > 0
    ? Math.round(filteredMeals.reduce((sum, m) => sum + (m.protein || 0), 0) / filteredMeals.length)
    : 0

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-start flex-wrap gap-4"
      >
        <div>
          <h1 className="font-heading font-bold text-3xl mb-2">Progress</h1>
          <p className="text-gray-500">Track your fitness journey over time</p>
        </div>
        <Select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          options={[
            { value: '7', label: 'Last 7 Days' },
            { value: '30', label: 'Last 30 Days' },
            { value: '90', label: 'Last 90 Days' },
          ]}
          className="w-40"
        />
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">💪</span>
            <p className="font-heading font-bold text-3xl">{totalWorkouts}</p>
            <p className="text-sm text-gray-500">Workouts</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">⏱️</span>
            <p className="font-heading font-bold text-3xl">{totalMinutes}</p>
            <p className="text-sm text-gray-500">Total Minutes</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">🔥</span>
            <p className="font-heading font-bold text-3xl">{avgCalories}</p>
            <p className="text-sm text-gray-500">Avg Daily Cal</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <span className="text-4xl mb-2 block">💪</span>
            <p className="font-heading font-bold text-3xl">{avgProtein}g</p>
            <p className="text-sm text-gray-500">Avg Daily Protein</p>
          </CardBody>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h2 className="font-heading font-bold text-xl">Workout Frequency</h2>
          </CardHeader>
          <CardBody>
            {workoutChartData.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={workoutChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="date" stroke="#6B7280" fontSize={12} />
                    <YAxis stroke="#6B7280" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '3px solid #000',
                        borderRadius: '8px',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="workouts"
                      stroke="#FF6B35"
                      strokeWidth={3}
                      dot={{ fill: '#FF6B35', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center">
                <p className="text-gray-500">No workout data in this period</p>
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-heading font-bold text-xl">Calorie Intake</h2>
          </CardHeader>
          <CardBody>
            {nutritionChartData.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={nutritionChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="date" stroke="#6B7280" fontSize={12} />
                    <YAxis stroke="#6B7280" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '3px solid #000',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="calories" fill="#06D6A0" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center">
                <p className="text-gray-500">No nutrition data in this period</p>
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-heading font-bold text-xl">Macro Distribution</h2>
          </CardHeader>
          <CardBody>
            {weeklyMacros.some(m => m.value > 0) ? (
              <div className="h-64 flex items-center">
                <ResponsiveContainer width="50%" height="100%">
                  <PieChart>
                    <Pie
                      data={weeklyMacros.filter(m => m.value > 0)}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {weeklyMacros.filter(m => m.value > 0).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-3">
                  {weeklyMacros.map((macro, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded-full border-2 border-black"
                        style={{ backgroundColor: macro.color }}
                      />
                      <span className="font-medium">{macro.name}</span>
                      <span className="ml-auto font-bold">{macro.value}g</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center">
                <p className="text-gray-500">No macro data available</p>
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-heading font-bold text-xl">Workout Types</h2>
          </CardHeader>
          <CardBody>
            {workoutTypeData.length > 0 ? (
              <div className="h-64 flex items-center">
                <ResponsiveContainer width="50%" height="100%">
                  <PieChart>
                    <Pie
                      data={workoutTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name }) => name}
                    >
                      {workoutTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-3">
                  {workoutTypeData.map((type, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded-full border-2 border-black"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="font-medium capitalize">{type.name}</span>
                      <span className="ml-auto font-bold">{type.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center">
                <p className="text-gray-500">No workout types recorded</p>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  )
}