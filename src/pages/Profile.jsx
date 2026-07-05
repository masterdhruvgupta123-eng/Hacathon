import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Input, Select } from '../components/ui/Input'
import { Toggle } from '../components/ui/Input'
import Button from '../components/ui/Button'
import { XPProgressBar } from '../components/common/ProgressRing'

const achievements = [
  { id: 1, icon: '🔥', name: 'On Fire', description: '7-day workout streak', unlocked: true },
  { id: 2, icon: '💪', name: 'First Blood', description: 'Complete first workout', unlocked: true },
  { id: 3, icon: '🏃', name: 'Runner', description: 'Complete 10 cardio sessions', unlocked: false },
  { id: 4, icon: '🍎', name: 'Nutrition Master', description: 'Log 30 meals', unlocked: false },
  { id: 5, icon: '🏆', name: 'Champion', description: 'Reach 1000 XP', unlocked: true },
  { id: 6, icon: '💎', name: 'Diamond', description: 'Reach 5000 XP', unlocked: false },
]

export default function Profile() {
  const { user, updateProfile, logout, isDemo } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(user?.name || '')
  const [goals, setGoals] = useState(user?.goals?.join(', ') || '')
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateProfile({
        name,
        goals: goals.split(',').map(g => g.trim()).filter(Boolean),
      })
      setIsEditing(false)
    } finally {
      setSaving(false)
    }
  }

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      logout()
    }
  }

  const totalXP = user?.totalXP || 0
  const level = user?.level || 1
  const xpForCurrentLevel = (level - 1) * 200
  const xpProgress = totalXP - xpForCurrentLevel

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-heading font-bold text-3xl mb-2">Profile</h1>
        <p className="text-gray-500">Manage your account and track achievements</p>
      </motion.div>

      {isDemo && (
        <Card className="bg-accent-yellow/10 border-accent-yellow">
          <CardBody className="flex items-center gap-4">
            <span className="text-3xl">⚠️</span>
            <div>
              <p className="font-heading font-bold">Demo Mode Active</p>
              <p className="text-sm text-gray-600">Changes won't be saved to the server</p>
            </div>
          </CardBody>
        </Card>
      )}

      <Card>
        <CardBody>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-primary text-white
                          flex items-center justify-center font-heading font-bold text-4xl border-4 border-black">
              {user?.avatar || user?.name?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 text-center sm:text-left">
              {isEditing ? (
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mb-2"
                />
              ) : (
                <h2 className="font-heading font-bold text-2xl">{user?.name}</h2>
              )}
              <p className="text-gray-500 mb-2">{user?.email}</p>
              <div className="flex items-center gap-4 justify-center sm:justify-start">
                <span className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-bold">
                  Level {level}
                </span>
                <span className="px-3 py-1 rounded-full bg-accent-yellow/20 text-sm font-bold">
                  {totalXP.toLocaleString()} XP
                </span>
              </div>
            </div>
            <div>
              {isEditing ? (
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                  <Button onClick={handleSave} loading={saving}>Save</Button>
                </div>
              ) : (
                <Button variant="outline" onClick={() => setIsEditing(true)}>Edit Profile</Button>
              )}
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-heading font-bold text-xl">Level Progress</h2>
        </CardHeader>
        <CardBody>
          <div className="flex items-center gap-6 mb-4">
            <div className="w-20 h-20 rounded-full bg-accent-yellow border-4 border-black
                          flex items-center justify-center">
              <span className="font-heading font-bold text-3xl">{level}</span>
            </div>
            <div className="flex-1">
              <XPProgressBar currentXP={xpProgress} level={level} />
              <p className="text-sm text-gray-500 mt-2">
                {200 - xpProgress} XP until Level {level + 1}
              </p>
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-heading font-bold text-xl">Stats</h2>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-neo bg-gray-50 border-2 border-black">
              <p className="font-heading font-bold text-3xl text-primary">{user?.currentStreak || 0}</p>
              <p className="text-sm text-gray-500">Day Streak</p>
            </div>
            <div className="text-center p-4 rounded-neo bg-gray-50 border-2 border-black">
              <p className="font-heading font-bold text-3xl text-secondary">{level}</p>
              <p className="text-sm text-gray-500">Current Level</p>
            </div>
            <div className="text-center p-4 rounded-neo bg-gray-50 border-2 border-black">
              <p className="font-heading font-bold text-3xl text-success">{achievements.filter(a => a.unlocked).length}</p>
              <p className="text-sm text-gray-500">Achievements</p>
            </div>
            <div className="text-center p-4 rounded-neo bg-gray-50 border-2 border-black">
              <p className="font-heading font-bold text-3xl text-accent-pink">{totalXP}</p>
              <p className="text-sm text-gray-500">Total XP</p>
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-heading font-bold text-xl">Goals</h2>
        </CardHeader>
        <CardBody>
          <div className="flex flex-wrap gap-2">
            {(user?.goals || ['General Fitness']).map((goal, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-primary/10 text-primary border-2 border-primary font-bold"
              >
                {goal.replace('_', ' ')}
              </span>
            ))}
          </div>
          {isEditing && (
            <div className="mt-4">
              <Input
                label="Goals (comma-separated)"
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="muscle_gain, weight_loss"
              />
            </div>
          )}
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-heading font-bold text-xl">Achievements</h2>
        </CardHeader>
        <CardBody>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`
                  p-4 rounded-neo border-3 border-black
                  ${achievement.unlocked ? 'bg-accent-yellow/10' : 'bg-gray-100 opacity-60'}
                `}
              >
                <span className="text-4xl mb-2 block">{achievement.icon}</span>
                <h3 className="font-heading font-bold">{achievement.name}</h3>
                <p className="text-sm text-gray-500">{achievement.description}</p>
                {achievement.unlocked && (
                  <span className="inline-block mt-2 px-2 py-1 rounded bg-success text-white text-xs font-bold">
                    Unlocked
                  </span>
                )}
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <Button variant="error" onClick={handleLogout} className="w-full">
            Log Out
          </Button>
        </CardBody>
      </Card>
    </div>
  )
}