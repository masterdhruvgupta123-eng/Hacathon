import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function TopBar({ onMenuClick }) {
  const { user, isDemo } = useAuth()

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b-3 border-black z-40">
      <div className="h-full px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="md:hidden w-10 h-10 rounded-neo border-3 border-black
                     flex items-center justify-center hover:bg-gray-100"
          >
            <span className="text-xl">☰</span>
          </button>
          
          <Link to="/" className="flex items-center gap-2">
            <span className="text-3xl">🏋️</span>
            <span className="font-heading font-bold text-xl hidden sm:block">FitForge</span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {isDemo && (
            <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent-yellow/20 border-2 border-accent-yellow text-sm font-bold">
              🔥 Demo Mode
            </span>
          )}

          <Link
            to="/profile"
            className="flex items-center gap-2 px-3 py-2 rounded-neo border-3 border-black
                     bg-gray-100 hover:bg-gray-200 transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-primary text-white
                          flex items-center justify-center font-heading font-bold">
              {user?.avatar || user?.name?.charAt(0) || 'U'}
            </div>
            <div className="hidden sm:block text-left">
              <p className="font-heading font-bold text-sm leading-tight">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-gray-500">
                Lvl {user?.level || 1}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  )
}