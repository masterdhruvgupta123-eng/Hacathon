import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { Input, Select, Checkbox } from '../components/ui/Input'
import Button from '../components/ui/Button'

const steps = [
  { id: 1, title: 'Account', icon: '👤' },
  { id: 2, title: 'Goals', icon: '🎯' },
  { id: 3, title: 'Experience', icon: '💪' },
]

const goalOptions = [
  { value: 'weight_loss', label: '🏃 Weight Loss', description: 'Burn fat and get lean' },
  { value: 'muscle_gain', label: '💪 Muscle Gain', description: 'Build strength and size' },
  { value: 'endurance', label: '🏃 Endurance', description: 'Improve stamina and cardio' },
  { value: 'general', label: '⚖️ General Fitness', description: 'Stay active and healthy' },
]

const experienceOptions = [
  { value: 'beginner', label: 'Beginner', description: 'Less than 6 months training' },
  { value: 'intermediate', label: 'Intermediate', description: '6 months to 2 years' },
  { value: 'advanced', label: 'Advanced', description: 'More than 2 years training' },
]

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    goals: [],
    experience: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setError('')
  }

  const toggleGoal = (goal) => {
    setFormData(prev => {
      const newGoals = prev.goals.includes(goal)
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
      return { ...prev, goals: newGoals }
    })
  }

  const nextStep = () => {
    if (currentStep === 1) {
      if (!formData.name || !formData.email || !formData.password) {
        setError('Please fill in all fields')
        return
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match')
        return
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters')
        return
      }
    }
    if (currentStep === 2 && formData.goals.length === 0) {
      setError('Please select at least one goal')
      return
    }
    if (currentStep === 3 && !formData.experience) {
      setError('Please select your experience level')
      return
    }
    
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1)
    } else {
      handleSubmit()
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleSubmit = async () => {
    setError('')
    setLoading(true)

    try {
      const result = await register(
        formData.name,
        formData.email,
        formData.password,
        formData.goals,
        formData.experience
      )
      
      if (result.success) {
        navigate('/')
      } else {
        setError(result.error || 'Registration failed')
      }
    } catch (err) {
      setError('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-light-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg"
      >
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🏋️</div>
          <h1 className="font-heading font-bold text-4xl mb-2">Join FitForge</h1>
          <p className="text-gray-500">Start your fitness transformation</p>
        </div>

        <div className="bg-white rounded-neo-lg shadow-neo-xl border-3 border-black p-6">
          <div className="flex justify-between mb-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex-1 flex items-center">
                <div className={`
                  w-12 h-12 rounded-full border-3 border-black flex items-center justify-center
                  font-heading font-bold text-xl transition-all
                  ${currentStep >= step.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-100'
                  }
                `}>
                  {step.icon}
                </div>
                {index < steps.length - 1 && (
                  <div className={`
                    flex-1 h-2 mx-2 rounded-full
                    ${currentStep > step.id ? 'bg-primary' : 'bg-gray-200'}
                  `} />
                )}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="font-heading font-bold text-2xl mb-6 text-center">
                  Create Your Account
                </h2>

                <Input
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  placeholder="John Doe"
                  icon="👤"
                />

                <Input
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  placeholder="you@example.com"
                  icon="📧"
                />

                <Input
                  label="Password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => updateFormData('password', e.target.value)}
                  placeholder="At least 6 characters"
                  icon="🔒"
                />

                <Input
                  label="Confirm Password"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => updateFormData('confirmPassword', e.target.value)}
                  placeholder="Confirm your password"
                  icon="🔐"
                />
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="font-heading font-bold text-2xl mb-2 text-center">
                  What are your goals?
                </h2>
                <p className="text-gray-500 text-center mb-6">
                  Select all that apply
                </p>

                <div className="grid grid-cols-1 gap-3">
                  {goalOptions.map((goal) => (
                    <div
                      key={goal.value}
                      onClick={() => toggleGoal(goal.value)}
                      className={`
                        p-4 rounded-neo border-3 border-black cursor-pointer
                        transition-all hover:shadow-neo-sm
                        ${formData.goals.includes(goal.value)
                          ? 'bg-primary/10 border-primary'
                          : 'bg-gray-50'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`
                          w-8 h-8 rounded-full border-3 border-black flex items-center justify-center
                          ${formData.goals.includes(goal.value)
                            ? 'bg-primary text-white'
                            : 'bg-white'
                          }
                        `}>
                          {formData.goals.includes(goal.value) ? '✓' : ''}
                        </div>
                        <div>
                          <p className="font-heading font-bold">{goal.label.split(' ')[1]}</p>
                          <p className="text-sm text-gray-500">{goal.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="font-heading font-bold text-2xl mb-2 text-center">
                  Your Experience Level
                </h2>
                <p className="text-gray-500 text-center mb-6">
                  This helps us customize your plan
                </p>

                <div className="space-y-3">
                  {experienceOptions.map((option) => (
                    <div
                      key={option.value}
                      onClick={() => updateFormData('experience', option.value)}
                      className={`
                        p-4 rounded-neo border-3 border-black cursor-pointer
                        transition-all hover:shadow-neo-sm
                        ${formData.experience === option.value
                          ? 'bg-secondary/10 border-secondary'
                          : 'bg-gray-50'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`
                          w-8 h-8 rounded-full border-3 border-black flex items-center justify-center
                          ${formData.experience === option.value
                            ? 'bg-secondary text-white'
                            : 'bg-white'
                          }
                        `}>
                          {formData.experience === option.value ? '✓' : ''}
                        </div>
                        <div>
                          <p className="font-heading font-bold">{option.label}</p>
                          <p className="text-sm text-gray-500">{option.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <div className="mt-4 p-3 rounded-neo bg-error/10 border-2 border-error text-error text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <Button variant="outline" onClick={prevStep} className="flex-1">
                Back
              </Button>
            )}
            <Button onClick={nextStep} loading={loading} className="flex-1">
              {currentStep === 3 ? 'Create Account' : 'Continue'}
            </Button>
          </div>
        </div>

        <p className="text-center mt-6 text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-bold hover:underline">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  )
}