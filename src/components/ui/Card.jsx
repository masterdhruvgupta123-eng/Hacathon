import { motion } from 'framer-motion'

export function Card({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : {}}
      className={`
        bg-white rounded-neo-lg shadow-neo-md border-3 border-black 
        transition-all duration-150
        ${hover ? 'hover:shadow-neo-lg' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function CardHeader({ children, className = '', ...props }) {
  return (
    <div className={`p-4 border-b-3 border-black ${className}`} {...props}>
      {children}
    </div>
  )
}

export function CardBody({ children, className = '', ...props }) {
  return (
    <div className={`p-4 ${className}`} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className = '', ...props }) {
  return (
    <div className={`p-4 border-t-3 border-black ${className}`} {...props}>
      {children}
    </div>
  )
}

export function StatCard({ 
  icon, 
  label, 
  value, 
  trend, 
  trendUp = true, 
  color = 'primary',
  className = '' 
}) {
  const colorClasses = {
    primary: 'bg-primary/10 border-primary',
    secondary: 'bg-secondary/10 border-secondary',
    accent: 'bg-accent-yellow/20 border-accent-yellow',
    success: 'bg-success/10 border-success',
    pink: 'bg-accent-pink/10 border-accent-pink',
  }

  return (
    <Card className={`overflow-hidden ${className}`}>
      <div className={`absolute top-0 left-0 w-2 h-full ${colorClasses[color].split('/')[0]}`} />
      <div className="p-4 pl-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-3xl">{icon}</span>
          {trend && (
            <span className={`text-sm font-bold ${trendUp ? 'text-success' : 'text-error'}`}>
              {trendUp ? '↑' : '↓'} {trend}
            </span>
          )}
        </div>
        <p className="text-gray-500 text-sm mb-1">{label}</p>
        <p className="font-heading font-bold text-2xl">{value}</p>
      </div>
    </Card>
  )
}

export function ActionCard({ 
  icon, 
  title, 
  description, 
  onClick, 
  color = 'primary',
  className = '' 
}) {
  const colorClasses = {
    primary: 'hover:border-primary',
    secondary: 'hover:border-secondary',
    accent: 'hover:border-accent-yellow',
    success: 'hover:border-success',
    pink: 'hover:border-accent-pink',
  }

  return (
    <Card 
      className={`cursor-pointer ${colorClasses[color]} ${className}`}
      onClick={onClick}
    >
      <CardBody className="text-center">
        <span className="text-4xl mb-3 block">{icon}</span>
        <h3 className="font-heading font-bold text-lg mb-2">{title}</h3>
        <p className="text-gray-500 text-sm">{description}</p>
      </CardBody>
    </Card>
  )
}