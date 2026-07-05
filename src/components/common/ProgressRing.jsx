import { motion } from 'framer-motion'

export function CircularProgress({
  progress,
  size = 120,
  strokeWidth = 10,
  color = '#FF6B35',
  bgColor = '#E9ECEF',
  showValue = true,
  label,
  className = '',
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-heading font-bold text-2xl">{Math.round(progress)}%</span>
          {label && <span className="text-xs text-gray-500">{label}</span>}
        </div>
      )}
    </div>
  )
}

export function LinearProgress({
  progress,
  color = '#FF6B35',
  bgColor = '#E9ECEF',
  height = 12,
  showValue = false,
  label,
  className = '',
}) {
  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="flex justify-between mb-1">
          {label && <span className="font-medium text-sm">{label}</span>}
          {showValue && <span className="font-bold text-sm">{Math.round(progress)}%</span>}
        </div>
      )}
      <div
        className="w-full rounded-full border-2 border-black overflow-hidden"
        style={{ height }}
      >
        <motion.div
          className="h-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

export function ProgressRing({
  progress,
  size = 80,
  strokeWidth = 6,
  color = 'primary',
  children,
  className = '',
}) {
  const colorMap = {
    primary: '#FF6B35',
    secondary: '#00B4D8',
    yellow: '#FFD60A',
    pink: '#FF006E',
    green: '#06D6A0',
  }

  return (
    <CircularProgress
      progress={progress}
      size={size}
      strokeWidth={strokeWidth}
      color={colorMap[color] || colorMap.primary}
      showValue={false}
      className={className}
    >
      {children}
    </CircularProgress>
  )
}

export function WorkoutProgressRing({ completed, total, size = 100 }) {
  const progress = total > 0 ? (completed / total) * 100 : 0
  return (
    <div className="relative">
      <CircularProgress
        progress={progress}
        size={size}
        strokeWidth={8}
        color="#06D6A0"
        showValue={false}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-heading font-bold text-lg">{completed}</span>
        <span className="text-xs text-gray-500">/ {total}</span>
      </div>
    </div>
  )
}

export function CaloriesProgressRing({ current, target, size = 100 }) {
  const progress = target > 0 ? (current / target) * 100 : 0
  const remaining = Math.max(0, target - current)
  return (
    <div className="text-center">
      <CircularProgress
        progress={progress}
        size={size}
        strokeWidth={8}
        color="#FF6B35"
        showValue={false}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-heading font-bold">{current}</span>
        <span className="text-xs text-gray-500">/ {target}</span>
      </div>
      <p className="mt-2 text-sm text-gray-500">{remaining} remaining</p>
    </div>
  )
}

export function StreakBadge({ streak, className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-2xl">🔥</span>
      <div>
        <span className="font-heading font-bold text-xl">{streak}</span>
        <span className="text-sm text-gray-500 ml-1">day streak</span>
      </div>
    </div>
  )
}

export function XPProgressBar({ currentXP, level, className = '' }) {
  const xpForNextLevel = 200
  const progress = ((currentXP % xpForNextLevel) / xpForNextLevel) * 100

  return (
    <div className={className}>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-heading font-bold">Level {level}</span>
        <span className="text-gray-500">{currentXP} XP</span>
      </div>
      <LinearProgress progress={progress} color="#FFD60A" height={10} />
    </div>
  )
}