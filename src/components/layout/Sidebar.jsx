import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { path: '/', icon: '🏠', label: 'Home' },
  { path: '/ai-chat', icon: '🤖', label: 'AI Coach' },
  { path: '/workout', icon: '💪', label: 'Workout' },
  { path: '/meal', icon: '🍽️', label: 'Nutrition' },
  { path: '/progress', icon: '📊', label: 'Progress' },
  { path: '/social', icon: '🏆', label: 'Social' },
  { path: '/profile', icon: '👤', label: 'Profile' },
  { path: '/settings', icon: '⚙️', label: 'Settings' },
]

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation()

  return (
    <>
      <aside className="hidden md:block fixed left-0 top-16 bottom-0 w-64 bg-white border-r-3 border-black z-30 overflow-y-auto">
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-neo border-3 border-black
                font-heading font-bold transition-all
                ${isActive 
                  ? 'bg-primary text-white shadow-neo-sm' 
                  : 'hover:bg-gray-100'
                }
              `}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t-3 border-black">
          <div className="p-4 rounded-neo bg-accent-yellow/20 border-3 border-black">
            <p className="font-heading font-bold text-sm mb-1">Pro Tip</p>
            <p className="text-xs text-gray-600">
              Track every workout to earn XP and level up your fitness journey!
            </p>
          </div>
        </div>
      </aside>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 border-r-3 border-black overflow-y-auto md:hidden"
          >
            <div className="p-4 border-b-3 border-black flex items-center justify-between">
              <span className="font-heading font-bold text-2xl">🏋️ FitForge</span>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-neo border-3 border-black bg-gray-100
                         flex items-center justify-center text-lg hover:bg-gray-200"
              >
                ✕
              </button>
            </div>

            <nav className="p-4 space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-4 py-3 rounded-neo border-3 border-black
                    font-heading font-bold transition-all
                    ${isActive 
                      ? 'bg-primary text-white shadow-neo-sm' 
                      : 'hover:bg-gray-100'
                    }
                  `}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="p-4 border-t-3 border-black">
              <div className="p-4 rounded-neo bg-accent-yellow/20 border-3 border-black">
                <p className="font-heading font-bold text-sm mb-1">Pro Tip</p>
                <p className="text-xs text-gray-600">
                  Track every workout to earn XP and level up your fitness journey!
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}