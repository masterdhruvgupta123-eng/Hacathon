import { useState } from 'react'
import { motion } from 'framer-motion'

export function Input({
  label,
  error,
  icon,
  className = '',
  type = 'text',
  ...props
}) {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block font-heading font-bold text-sm mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">
            {icon}
          </span>
        )}
        <input
          type={type}
          className={`
            w-full px-4 py-3 rounded-neo border-3 border-black bg-white
            focus:outline-none focus:ring-4 transition-all
            ${icon ? 'pl-11' : ''}
            ${error ? 'border-error focus:ring-error/30' : 'focus:ring-primary/30'}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-error text-sm mt-1 font-medium">{error}</p>
      )}
    </div>
  )
}

export function Textarea({
  label,
  error,
  className = '',
  ...props
}) {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block font-heading font-bold text-sm mb-2">
          {label}
        </label>
      )}
      <textarea
        className={`
          w-full px-4 py-3 rounded-neo border-3 border-black bg-white
          focus:outline-none focus:ring-4 transition-all resize-none
          ${error ? 'border-error focus:ring-error/30' : 'focus:ring-primary/30'}
        `}
        {...props}
      />
      {error && (
        <p className="text-error text-sm mt-1 font-medium">{error}</p>
      )}
    </div>
  )
}

export function Select({
  label,
  error,
  options = [],
  className = '',
  ...props
}) {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block font-heading font-bold text-sm mb-2">
          {label}
        </label>
      )}
      <select
        className={`
          w-full px-4 py-3 rounded-neo border-3 border-black bg-white
          focus:outline-none focus:ring-4 transition-all
          ${error ? 'border-error focus:ring-error/30' : 'focus:ring-primary/30'}
        `}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-error text-sm mt-1 font-medium">{error}</p>
      )}
    </div>
  )
}

export function NumberStepper({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  unit,
  className = '',
}) {
  const handleDecrement = () => {
    const newValue = Math.max(min, value - step)
    onChange(newValue)
  }

  const handleIncrement = () => {
    const newValue = Math.min(max, value + step)
    onChange(newValue)
  }

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block font-heading font-bold text-sm mb-2">
          {label}
        </label>
      )}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={value <= min}
          className={`
            w-12 h-12 rounded-neo border-3 border-black bg-white
            font-heading font-bold text-xl
            hover:shadow-neo-sm transition-all
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
        >
          -
        </button>
        <div className="flex-1 text-center">
          <span className="font-heading font-bold text-2xl">
            {value}
          </span>
          {unit && <span className="text-gray-500 ml-1">{unit}</span>}
        </div>
        <button
          type="button"
          onClick={handleIncrement}
          disabled={value >= max}
          className={`
            w-12 h-12 rounded-neo border-3 border-black bg-white
            font-heading font-bold text-xl
            hover:shadow-neo-sm transition-all
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
        >
          +
        </button>
      </div>
    </div>
  )
}

export function Toggle({
  label,
  checked,
  onChange,
  className = '',
}) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      {label && (
        <span className="font-heading font-bold">{label}</span>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`
          relative w-16 h-8 rounded-neo border-3 border-black
          transition-all duration-200
          ${checked ? 'bg-success' : 'bg-gray-200'}
        `}
      >
        <motion.div
          className="absolute top-1 w-5 h-5 bg-white rounded-full border-2 border-black"
          animate={{ left: checked ? '2.5rem' : '0.25rem' }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  )
}

export function Checkbox({
  label,
  checked,
  onChange,
  className = '',
}) {
  return (
    <label className={`flex items-center gap-3 cursor-pointer ${className}`}>
      <div
        onClick={() => onChange(!checked)}
        className={`
          w-8 h-8 rounded-neo border-3 border-black
          flex items-center justify-center
          transition-all duration-150
          ${checked ? 'bg-success' : 'bg-white'}
        `}
      >
        {checked && <span className="text-white font-bold">✓</span>}
      </div>
      <span className="font-medium">{label}</span>
    </label>
  )
}