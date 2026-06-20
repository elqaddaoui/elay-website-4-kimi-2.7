import { useScroll, useSpring } from 'framer-motion'

export const useScrollProgress = (ref) => {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return { scrollYProgress, scaleX }
}
