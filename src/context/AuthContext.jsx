import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const DEMO_USER = {
  id: 'demo-1',
  name: 'Demo User',
  email: 'demo@fitforge.ai',
  avatar: 'D',
  goals: ['muscle_gain'],
  experience: 'intermediate',
  achievements: ['first_blood'],
  totalXP: 450,
  level: 3,
  currentStreak: 7,
  createdAt: new Date().toISOString(),
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isDemo, setIsDemo] = useState(true)

  useEffect(() => {
    const storedToken = localStorage.getItem('fitforge_token')
    const storedUser = localStorage.getItem('fitforge_user')
    const isDemoMode = localStorage.getItem('fitforge_demo_mode')
    
    if (storedToken && storedUser) {
      try {
        setToken(storedToken)
        setUser(JSON.parse(storedUser))
        setIsDemo(isDemoMode === 'true')
      } catch (e) {
        localStorage.removeItem('fitforge_token')
        localStorage.removeItem('fitforge_user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Try demo login first
    if (email === 'demo@fitforge.ai' || (email && password)) {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const mockToken = 'demo_token_' + Date.now()
      localStorage.setItem('fitforge_token', mockToken)
      localStorage.setItem('fitforge_user', JSON.stringify(DEMO_USER))
      localStorage.setItem('fitforge_demo_mode', 'true')
      setToken(mockToken)
      setUser(DEMO_USER)
      setIsDemo(true)
      return { success: true }
    }
    
    // Try backend login
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      
      const data = await response.json()
      
      if (response.ok) {
        localStorage.setItem('fitforge_token', data.token)
        localStorage.setItem('fitforge_user', JSON.stringify(data.user))
        localStorage.setItem('fitforge_demo_mode', 'false')
        setToken(data.token)
        setUser(data.user)
        setIsDemo(false)
        return { success: true }
      } else {
        return { success: false, error: data.message || 'Login failed' }
      }
    } catch (error) {
      // Backend not available, use demo
      const mockToken = 'demo_token_' + Date.now()
      localStorage.setItem('fitforge_token', mockToken)
      localStorage.setItem('fitforge_user', JSON.stringify(DEMO_USER))
      localStorage.setItem('fitforge_demo_mode', 'true')
      setToken(mockToken)
      setUser(DEMO_USER)
      setIsDemo(true)
      return { success: true }
    }
  }

  const register = async (name, email, password, goals, experience) => {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, goals, experience }),
      })
      
      const data = await response.json()
      
      if (response.ok) {
        localStorage.setItem('fitforge_token', data.token)
        localStorage.setItem('fitforge_user', JSON.stringify(data.user))
        localStorage.setItem('fitforge_demo_mode', 'false')
        setToken(data.token)
        setUser(data.user)
        setIsDemo(false)
        return { success: true }
      } else {
        return { success: false, error: data.message }
      }
    } catch (error) {
      // Use demo mode
      const newUser = {
        ...DEMO_USER,
        id: 'user_' + Date.now(),
        name,
        email,
        goals: goals || ['general'],
        experience: experience || 'beginner',
      }
      
      const mockToken = 'demo_token_' + Date.now()
      localStorage.setItem('fitforge_token', mockToken)
      localStorage.setItem('fitforge_user', JSON.stringify(newUser))
      localStorage.setItem('fitforge_demo_mode', 'true')
      setToken(mockToken)
      setUser(newUser)
      setIsDemo(true)
      return { success: true }
    }
  }

  const googleLogin = async (googleToken) => {
    try {
      const response = await fetch(`${API_URL}/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ googleToken }),
      })
      
      const data = await response.json()
      
      if (response.ok) {
        localStorage.setItem('fitforge_token', data.token)
        localStorage.setItem('fitforge_user', JSON.stringify(data.user))
        localStorage.setItem('fitforge_demo_mode', 'false')
        setToken(data.token)
        setUser(data.user)
        setIsDemo(false)
        return { success: true }
      }
    } catch (error) {
      console.log('Google login failed, using demo')
    }
    
    return login('demo@fitforge.ai', 'demo')
  }

  const logout = () => {
    localStorage.removeItem('fitforge_token')
    localStorage.removeItem('fitforge_user')
    localStorage.removeItem('fitforge_demo_mode')
    setToken(null)
    setUser(null)
    setIsDemo(true)
  }

  const updateProfile = async (updates) => {
    if (isDemo) {
      const updatedUser = { ...user, ...updates }
      localStorage.setItem('fitforge_user', JSON.stringify(updatedUser))
      setUser(updatedUser)
      return { success: true }
    }

    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updates),
      })
      
      const data = await response.json()
      
      if (response.ok) {
        localStorage.setItem('fitforge_user', JSON.stringify(data.user))
        setUser(data.user)
        return { success: true }
      }
    } catch (error) {
      const updatedUser = { ...user, ...updates }
      localStorage.setItem('fitforge_user', JSON.stringify(updatedUser))
      setUser(updatedUser)
    }
    
    return { success: true }
  }

  const value = {
    user,
    token,
    loading,
    isDemo,
    login,
    register,
    googleLogin,
    logout,
    updateProfile,
    isAuthenticated: !!user,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === null) {
    return {
      user: null,
      token: null,
      loading: false,
      isDemo: true,
      login: async () => ({ success: false }),
      register: async () => ({ success: false }),
      googleLogin: async () => ({ success: false }),
      logout: () => {},
      updateProfile: async () => ({ success: false }),
      isAuthenticated: false,
    }
  }
  return context
}