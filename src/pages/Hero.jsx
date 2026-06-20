import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Play, Sparkles, Zap } from 'lucide-react'
import AnimatedText from '../components/AnimatedText'
import MagneticButton from '../components/MagneticButton'
import FloatingShape from '../components/FloatingShape'

const Hero = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16 px-4 sm:px-6 lg:px-8"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <FloatingShape
          className="absolute top-[15%] left-[10%] w-24 h-24 sm:w-32 sm:h-32 opacity-60"
          delay={0}
          duration={8}
        >
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-neon-orange to-neon-pink blur-[2px] rotate-12" />
        </FloatingShape>
        <FloatingShape
          className="absolute top-[25%] right-[15%] w-16 h-16 sm:w-24 sm:h-24 opacity-50"
          delay={2}
          duration={10}
        >
          <div className="w-full h-full rounded-full bg-gradient-to-br from-neon-purple to-neon-blue blur-[2px]" />
        </FloatingShape>
        <FloatingShape
          className="absolute bottom-[30%] left-[20%] w-20 h-20 sm:w-28 sm:h-28 opacity-40"
          delay={4}
          duration={7}
        >
          <div className="w-full h-full rounded-3xl bg-gradient-to-br from-neon-cyan to-neon-blue blur-[2px] -rotate-12" />
        </FloatingShape>
        <FloatingShape
          className="absolute bottom-[20%] right-[10%] w-12 h-12 sm:w-20 sm:h-20 opacity-50"
          delay={1}
          duration={9}
        >
          <div className="w-full h-full rounded-full bg-gradient-to-br from-neon-pink to-neon-purple blur-[2px]" />
        </FloatingShape>
      </div>

      <motion.div
        className="relative z-10 max-w-7xl mx-auto text-center"
        style={{ y, opacity, scale }}
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-glass border border-white/10 mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Sparkles className="w-4 h-4 text-neon-orange" />
          <span className="text-xs sm:text-sm font-medium text-white/80">Award-Winning Creative Agency</span>
          <Zap className="w-4 h-4 text-neon-cyan" />
        </motion.div>

        <h1 id="hero-heading" className="text-display-xl font-bold mb-6 sm:mb-8">
          <span className="block text-white">
            <AnimatedText text="We craft digital" delay={0.3} />
          </span>
          <span className="block text-gradient">
            <AnimatedText text="universes that" delay={0.6} />
          </span>
          <span className="block text-white">
            <AnimatedText text="move people." delay={0.9} />
          </span>
        </h1>

        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-white/60 max-w-3xl mx-auto mb-10 sm:mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          ELAY DIGITAL is a premium creative technology agency based in Morocco. We transform brands into immersive experiences through design, development, motion, and strategy.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <MagneticButton
            href="#contact"
            className="group px-8 py-4 rounded-full bg-gradient-to-r from-neon-orange via-neon-pink to-neon-purple text-white font-semibold text-base sm:text-lg hover:shadow-neon-pink hover:-translate-y-1 transition-all duration-300"
          >
            Start Your Project
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </MagneticButton>
          <MagneticButton
            href="#portfolio"
            className="group px-8 py-4 rounded-full bg-glass border border-white/20 text-white font-semibold text-base sm:text-lg hover:bg-white/10 hover:border-white/40 transition-all duration-300"
          >
            <Play className="mr-2 w-5 h-5 text-neon-cyan" />
            View Our Work
          </MagneticButton>
        </motion.div>

        <motion.div
          className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          {[
            { value: '150+', label: 'Projects Delivered' },
            { value: '8+', label: 'Years of Excellence' },
            { value: '50+', label: 'Global Brands' },
            { value: '12', label: 'Industry Awards' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="p-4 sm:p-6 rounded-2xl bg-glass border border-white/10 text-center"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-space-950 to-transparent pointer-events-none" />
    </section>
  )
}

export default Hero
