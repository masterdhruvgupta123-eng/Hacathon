import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { Input } from '../components/ui/Input'
import Button from '../components/ui/Button'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login(email, password)
      if (result.success) {
        navigate('/')
      } else {
        setError(result.error || 'Login failed')
      }
    } catch (err) {
      setError('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleDemoLogin = async () => {
    setLoading(true)
    try {
      await login('demo@fitforge.ai', 'demo')
      navigate('/')
    } catch (err) {
      setError('Demo login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-light-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-6xl mb-4"
          >
            🏋️
          </motion.div>
          <h1 className="font-heading font-bold text-4xl mb-2">FitForge</h1>
          <p className="text-gray-500">Level up your fitness journey</p>
        </div>

        <div className="bg-white rounded-neo-lg shadow-neo-xl border-3 border-black p-6">
          <h2 className="font-heading font-bold text-2xl mb-6 text-center">
            Welcome Back!
          </h2>

          <form onSubmit={handleSubmit}>
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              icon="📧"
              required
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              icon="🔒"
              required
            />

            {error && (
              <div className="mb-4 p-3 rounded-neo bg-error/10 border-2 border-error text-error text-sm">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full mt-4" loading={loading}>
              Login
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative flex items-center justify-center mb-4">
              <div className="border-t-3 border-black w-full" />
              <span className="absolute bg-white px-4 text-sm font-bold">OR</span>
            </div>

            <Button
              variant="secondary"
              className="w-full"
              onClick={handleDemoLogin}
              loading={loading}
              icon="⚡"
            >
              Try Demo Account
            </Button>
          </div>

          <p className="text-center mt-6 text-sm text-gray-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary font-bold hover:underline">
              Sign Up
            </Link>
          </p>
        </div>

        <div className="mt-6 text-center text-sm text-gray-400">
          <p>By continuing, you agree to our Terms of Service</p>
        </div>
      </motion.div>
    </div>
  )
}