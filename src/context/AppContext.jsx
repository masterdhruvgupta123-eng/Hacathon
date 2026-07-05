import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useAuth } from './AuthContext'

const AppContext = createContext(null)

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export function AppProvider({ children }) {
  const { token, isDemo } = useAuth()
  const [workoutPlans, setWorkoutPlans] = useState([])
  const [workoutLogs, setWorkoutLogs] = useState([])
  const [mealLogs, setMealLogs] = useState([])
  const [friends, setFriends] = useState([])
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [pendingSync, setPendingSync] = useState([])

  useEffect(() => {
    if (token && !isDemo) {
      fetchFromBackend()
    } else {
      loadFromLocalStorage()
    }
  }, [token, isDemo])

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const loadFromLocalStorage = () => {
    const storedPlans = localStorage.getItem('fitforge_plans')
    const storedLogs = localStorage.getItem('fitforge_workouts')
    const storedMeals = localStorage.getItem('fitforge_meals')
    const storedFriends = localStorage.getItem('fitforge_friends')
    
    if (storedPlans) setWorkoutPlans(JSON.parse(storedPlans))
    if (storedLogs) setWorkoutLogs(JSON.parse(storedLogs))
    if (storedMeals) setMealLogs(JSON.parse(storedMeals))
    if (storedFriends) setFriends(JSON.parse(storedFriends))
  }

  const fetchFromBackend = async () => {
    if (!token) return

    try {
      const headers = { 'Authorization': `Bearer ${token}` }
      
      const [plansRes, logsRes, mealsRes, friendsRes] = await Promise.all([
        fetch(`${API_URL}/workouts/plans`, { headers }),
        fetch(`${API_URL}/workouts/logs`, { headers }),
        fetch(`${API_URL}/meals/logs`, { headers }),
        fetch(`${API_URL}/social/friends`, { headers }),
      ])

      if (plansRes.ok) setWorkoutPlans(await plansRes.json())
      if (logsRes.ok) setWorkoutLogs(await logsRes.json())
      if (mealsRes.ok) setMealLogs(await mealsRes.json())
      if (friendsRes.ok) setFriends(await friendsRes.json())
    } catch (error) {
      loadFromLocalStorage()
    }
  }

  const addXP = useCallback(async (amount) => {
    if (!token || isDemo) {
      const storedUser = localStorage.getItem('fitforge_user')
      if (storedUser) {
        const user = JSON.parse(storedUser)
        user.totalXP = (user.totalXP || 0) + amount
        user.level = Math.floor(user.totalXP / 200) + 1
        localStorage.setItem('fitforge_user', JSON.stringify(user))
      }
      return
    }

    try {
      await fetch(`${API_URL}/auth/xp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ amount }),
      })
    } catch (error) {
      console.log('XP update queued')
    }
  }, [token, isDemo])

  const logWorkout = async (workout) => {
    const loggedWorkout = { 
      ...workout, 
      id: Date.now().toString(), 
      date: new Date().toISOString(),
    }

    setWorkoutLogs(prev => {
      const updated = [loggedWorkout, ...prev]
      localStorage.setItem('fitforge_workouts', JSON.stringify(updated))
      return updated
    })
    
    addXP(10)

    if (!token || isDemo) return loggedWorkout

    try {
      const response = await fetch(`${API_URL}/workouts/logs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(workout),
      })
      
      if (response.ok) {
        const data = await response.json()
        setWorkoutLogs(prev => prev.map(log => log.id === loggedWorkout.id ? data : log))
        return data
      }
    } catch (error) {
      queueForSync({ type: 'workout', data: workout })
    }
    
    return loggedWorkout
  }

  const logMeal = async (meal) => {
    const loggedMeal = { 
      ...meal, 
      id: Date.now().toString(), 
      date: new Date().toISOString(),
    }

    setMealLogs(prev => {
      const updated = [loggedMeal, ...prev]
      localStorage.setItem('fitforge_meals', JSON.stringify(updated))
      return updated
    })
    
    addXP(5)

    if (!token || isDemo) return loggedMeal

    try {
      const response = await fetch(`${API_URL}/meals/logs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(meal),
      })
      
      if (response.ok) {
        const data = await response.json()
        setMealLogs(prev => prev.map(meal => meal.id === loggedMeal.id ? data : meal))
        return data
      }
    } catch (error) {
      queueForSync({ type: 'meal', data: meal })
    }
    
    return loggedMeal
  }

  const saveWorkoutPlan = async (plan) => {
    const savedPlan = { 
      ...plan, 
      id: Date.now().toString(), 
      createdAt: new Date().toISOString(),
    }

    setWorkoutPlans(prev => {
      const updated = [savedPlan, ...prev]
      localStorage.setItem('fitforge_plans', JSON.stringify(updated))
      return updated
    })

    if (!token || isDemo) return savedPlan

    try {
      const response = await fetch(`${API_URL}/workouts/plans`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(plan),
      })
      
      if (response.ok) {
        const data = await response.json()
        setWorkoutPlans(prev => prev.map(p => p.id === savedPlan.id ? data : p))
        return data
      }
    } catch (error) {
      queueForSync({ type: 'plan', data: plan })
    }
    
    return savedPlan
  }

  const syncToGoogleSheets = async (data, type) => {
    if (!token) return { success: false }
    
    try {
      const response = await fetch(`${API_URL}/sync/sheets`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ data, type }),
      })
      return await response.json()
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const exportToGoogleDrive = async (workoutPlan) => {
    if (!token) return { success: false }
    
    try {
      const response = await fetch(`${API_URL}/sync/drive`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ data: workoutPlan }),
      })
      return await response.json()
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const queueForSync = (item) => {
    const pending = JSON.parse(localStorage.getItem('fitforge_pending_sync') || '[]')
    pending.push({ ...item, timestamp: Date.now() })
    localStorage.setItem('fitforge_pending_sync', JSON.stringify(pending))
    setPendingSync(pending)
  }

  const syncPending = async () => {
    if (!token) return 0
    
    const pending = JSON.parse(localStorage.getItem('fitforge_pending_sync') || '[]')
    if (pending.length === 0) return 0

    let synced = 0
    for (const item of pending) {
      try {
        if (item.type === 'workout') {
          await fetch(`${API_URL}/workouts/logs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify(item.data),
          })
        } else if (item.type === 'meal') {
          await fetch(`${API_URL}/meals/logs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify(item.data),
          })
        } else if (item.type === 'plan') {
          await fetch(`${API_URL}/workouts/plans`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify(item.data),
          })
        }
        synced++
      } catch (error) {
        console.log('Sync failed for item:', item)
      }
    }

    if (synced > 0) {
      const remaining = pending.slice(synced)
      localStorage.setItem('fitforge_pending_sync', JSON.stringify(remaining))
      setPendingSync(remaining)
    }

    return synced
  }

  return (
    <AppContext.Provider value={{
      workoutPlans,
      workoutLogs,
      mealLogs,
      friends,
      isOnline,
      pendingSync,
      logWorkout,
      logMeal,
      saveWorkoutPlan,
      addXP,
      syncPending,
      syncToGoogleSheets,
      exportToGoogleDrive,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    return {
      workoutPlans: [],
      workoutLogs: [],
      mealLogs: [],
      friends: [],
      isOnline: true,
      pendingSync: [],
      logWorkout: async () => ({}),
      logMeal: async () => ({}),
      saveWorkoutPlan: async () => ({}),
      addXP: async () => {},
      syncPending: async () => 0,
      syncToGoogleSheets: async () => ({ success: false }),
      exportToGoogleDrive: async () => ({ success: false }),
    }
  }
  return context
}