import { motion } from 'framer-motion'

const FloatingShape = ({ className = '', delay = 0, duration = 6, children }) => {
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -20, 0],
        rotate: [0, 3, -3, 0],
        scale: [1, 1.02, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      aria-hidden="true"
    >
      {children}
    </motion.div>
  )
}

export default FloatingShape
