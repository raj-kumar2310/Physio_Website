import { motion } from 'framer-motion'

/**
 * Reusable Card component with hover effects
 */
const Card = ({
  children,
  className = '',
  hover = true,
  padding = true,
  onClick,
  ...props
}) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hover ? { y: -4, boxShadow: '0 12px 40px rgba(10, 107, 107, 0.2)' } : {}}
      transition={{ duration: 0.2 }}
      className={`
        bg-white rounded-2xl shadow-clinic
        ${padding ? 'p-6' : ''}
        ${hover ? 'cursor-pointer' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Card with colored top border accent
 */
export const AccentCard = ({ children, className = '', accent = 'primary', ...props }) => {
  const accents = {
    primary: 'border-t-4 border-primary-500',
    secondary: 'border-t-4 border-secondary-500',
  }
  return (
    <Card className={`${accents[accent]} ${className}`} {...props}>
      {children}
    </Card>
  )
}

/**
 * Stat card for numbers / metrics
 */
export const StatCard = ({ value, label, icon: Icon, className = '' }) => (
  <div
    className={`text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 ${className}`}
  >
    {Icon && <Icon className="w-8 h-8 mx-auto mb-3 text-secondary-400" />}
    <div className="text-4xl font-bold text-white mb-1">{value}</div>
    <div className="text-white/80 text-sm font-medium">{label}</div>
  </div>
)

export default Card
