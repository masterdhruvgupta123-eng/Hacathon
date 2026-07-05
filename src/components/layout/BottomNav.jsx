import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const navItems = [
  { path: '/', icon: '🏠', label: 'Home' },
  { path: '/ai-chat', icon: '🤖', label: 'AI' },
  { path: '/workout', icon: '💪', label: 'Workout' },
  { path: '/meal', icon: '🍽️', label: 'Meal' },
  { path: '/progress', icon: '📊', label: 'Stats' },
]

export default function BottomNav({ className = '' }) {
  const location = useLocation()

  return (
    <nav className={`fixed bottom-0 left-0 right-0 bg-white border-t-3 border-black z-40 ${className}`}>
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex flex-col items-center gap-1 px-3 py-2 rounded-neo
              font-heading font-bold text-xs transition-all
              ${isActive
                ? 'text-primary'
                : 'text-gray-500 hover:text-gray-700'
              }
            `}
          >
            {({ isActive }) => (
              <>
                <span className={`text-2xl ${isActive ? 'scale-110' : ''}`}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="bottomNavIndicator"
                    className="absolute -bottom-2 w-8 h-1 bg-primary rounded-full"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}