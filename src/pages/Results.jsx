import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import RevealOnScroll from '../components/RevealOnScroll'

const stats = [
  { value: 150, suffix: '+', label: 'Projects Delivered' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 12, suffix: '', label: 'Industry Awards' },
  { value: 320, suffix: '%', label: 'Average ROI Growth' },
]

const AnimatedCounter = ({ value, suffix, label, inView }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return

    let start = 0
    const duration = 2000
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(easeOut * value)
      setCount(current)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(value)
      }
    }

    requestAnimationFrame(animate)
  }, [inView, value])

  return (
    <div className="text-center p-6 sm:p-8 rounded-3xl bg-glass border border-white/10">
      <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-gradient mb-2">
        {count}
        {suffix}
      </div>
      <div className="text-sm sm:text-base text-white/60 font-medium">{label}</div>
    </div>
  )
}

const Results = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="results" className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 xl:px-12" aria-labelledby="results-heading">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Results"
          title="Numbers that speak louder than words"
          description="Our work is measured by the real business outcomes we create for our partners."
          align="center"
        />
        <div id="results-heading" className="sr-only">Results</div>

        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              inView={isInView}
            />
          ))}
        </div>

        <RevealOnScroll delay={0.3}>
          <div className="mt-16 sm:mt-20 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-neon-orange/10 via-neon-pink/10 to-neon-purple/10 border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">3x Faster</div>
                <div className="text-sm text-white/60">Average project delivery</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">24/7</div>
                <div className="text-sm text-white/60">Support for retainer clients</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">100%</div>
                <div className="text-sm text-white/60">Projects delivered on scope</div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}

export default Results
