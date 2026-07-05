import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { AppProvider } from './context/AppContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import AIChat from './pages/AIChat'
import WorkoutTracker from './pages/WorkoutTracker'
import MealTracker from './pages/MealTracker'
import Progress from './pages/Progress'
import Social from './pages/Social'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import Layout from './components/layout/Layout'

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-light-bg flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4 animate-bounce">🏋️</div>
        <p className="font-heading font-bold text-xl text-primary">LOADING...</p>
      </div>
    </div>
  )
}

function DashboardLayout() {
  return (
    <AppProvider>
      <Layout>
        <Outlet />
      </Layout>
    </AppProvider>
  )
}

function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return <LoadingScreen />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <DashboardLayout />
}

function PublicRoute() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return <LoadingScreen />
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

function App() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/ai-chat" element={<AIChat />} />
        <Route path="/workout" element={<WorkoutTracker />} />
        <Route path="/meal" element={<MealTracker />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/social" element={<Social />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App