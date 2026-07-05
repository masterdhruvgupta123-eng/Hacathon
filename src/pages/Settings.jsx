import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Toggle, Select } from '../components/ui/Input'
import Button from '../components/ui/Button'

export default function Settings() {
  const { user, updateProfile, isDemo } = useAuth()
  const [settings, setSettings] = useState({
    notifications: {
      workoutReminders: true,
      mealReminders: true,
      challengeUpdates: true,
      socialNotifications: false,
    },
    privacy: {
      showProgress: true,
      showWorkouts: true,
      publicProfile: false,
    },
    preferences: {
      units: 'imperial',
      theme: 'light',
      language: 'en',
    },
  })
  const [saving, setSaving] = useState(false)

  const updateSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }))
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateProfile({ settings })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-heading font-bold text-3xl mb-2">Settings</h1>
        <p className="text-gray-500">Customize your FitForge experience</p>
      </motion.div>

      {isDemo && (
        <Card className="bg-accent-yellow/10 border-accent-yellow">
          <CardBody className="flex items-center gap-4">
            <span className="text-3xl">⚠️</span>
            <div>
              <p className="font-heading font-bold">Demo Mode</p>
              <p className="text-sm text-gray-600">Settings won't be saved to the server</p>
            </div>
          </CardBody>
        </Card>
      )}

      <Card>
        <CardHeader>
          <h2 className="font-heading font-bold text-xl">Notifications</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <Toggle
            label="Workout Reminders"
            checked={settings.notifications.workoutReminders}
            onChange={(val) => updateSetting('notifications', 'workoutReminders', val)}
          />
          <Toggle
            label="Meal Reminders"
            checked={settings.notifications.mealReminders}
            onChange={(val) => updateSetting('notifications', 'mealReminders', val)}
          />
          <Toggle
            label="Challenge Updates"
            checked={settings.notifications.challengeUpdates}
            onChange={(val) => updateSetting('notifications', 'challengeUpdates', val)}
          />
          <Toggle
            label="Social Notifications"
            checked={settings.notifications.socialNotifications}
            onChange={(val) => updateSetting('notifications', 'socialNotifications', val)}
          />
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-heading font-bold text-xl">Privacy</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <Toggle
            label="Show Progress to Friends"
            checked={settings.privacy.showProgress}
            onChange={(val) => updateSetting('privacy', 'showProgress', val)}
          />
          <Toggle
            label="Show Workouts to Friends"
            checked={settings.privacy.showWorkouts}
            onChange={(val) => updateSetting('privacy', 'showWorkouts', val)}
          />
          <Toggle
            label="Public Profile"
            checked={settings.privacy.publicProfile}
            onChange={(val) => updateSetting('privacy', 'publicProfile', val)}
          />
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-heading font-bold text-xl">Preferences</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <Select
            label="Units"
            value={settings.preferences.units}
            onChange={(e) => updateSetting('preferences', 'units', e.target.value)}
            options={[
              { value: 'imperial', label: 'Imperial (lbs, ft)' },
              { value: 'metric', label: 'Metric (kg, cm)' },
            ]}
          />
          <Select
            label="Theme"
            value={settings.preferences.theme}
            onChange={(e) => updateSetting('preferences', 'theme', e.target.value)}
            options={[
              { value: 'light', label: 'Light ☀️' },
              { value: 'dark', label: 'Dark 🌙' },
            ]}
          />
          <Select
            label="Language"
            value={settings.preferences.language}
            onChange={(e) => updateSetting('preferences', 'language', e.target.value)}
            options={[
              { value: 'en', label: 'English' },
              { value: 'es', label: 'Español' },
              { value: 'fr', label: 'Français' },
            ]}
          />
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-heading font-bold text-xl">Data Management</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <Button variant="outline" className="w-full justify-center">
            📥 Export Workout Data
          </Button>
          <Button variant="outline" className="w-full justify-center">
            📥 Export Nutrition Data
          </Button>
          <Button variant="outline" className="w-full justify-center">
            🔗 Sync to Google Sheets
          </Button>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-heading font-bold text-xl">About</h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-2 text-sm text-gray-500">
            <p><strong>FitForge</strong> v1.0.0</p>
            <p>Your AI-powered fitness companion</p>
            <p>Built with React + Tailwind CSS</p>
          </div>
        </CardBody>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} loading={saving}>
          Save Settings
        </Button>
      </div>
    </div>
  )
}