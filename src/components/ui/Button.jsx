import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary/90',
  secondary: 'bg-secondary text-white hover:bg-secondary/90',
  accent: 'bg-accent-yellow text-black hover:bg-accent-yellow/90',
  success: 'bg-success text-white hover:bg-success/90',
  error: 'bg-error text-white hover:bg-error/90',
  outline: 'bg-transparent border-3 border-black hover:bg-gray-100',
  ghost: 'bg-transparent hover:bg-gray-100',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  icon,
  onClick,
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        font-heading font-bold rounded-neo border-3 border-black shadow-neo-md
        transition-all duration-150 
        hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]
        active:shadow-none active:translate-x-[3px] active:translate-y-[3px]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-neo-md disabled:hover:translate-x-0 disabled:hover:translate-y-0
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      <span className="flex items-center justify-center gap-2">
        {loading ? (
          <span className="animate-spin">⏳</span>
        ) : icon ? (
          <span className="text-xl">{icon}</span>
        ) : null}
        {children}
      </span>
    </motion.button>
  )
}