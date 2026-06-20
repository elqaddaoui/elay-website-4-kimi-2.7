import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Search, Lightbulb, PenTool, Code, Rocket, TrendingUp } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Discovery',
    description: 'We immerse ourselves in your brand, market, audience, and ambitions to uncover the strategic core of the project.',
  },
  {
    icon: Lightbulb,
    number: '02',
    title: 'Strategy',
    description: 'We define positioning, messaging, user journeys, and technical architecture that will guide every creative decision.',
  },
  {
    icon: PenTool,
    number: '03',
    title: 'Design',
    description: 'We craft high-fidelity visual directions, prototypes, and motion studies that bring the strategy to life.',
  },
  {
    icon: Code,
    number: '04',
    title: 'Development',
    description: 'Our engineers build with modern stacks, clean architecture, and performance as a non-negotiable standard.',
  },
  {
    icon: Rocket,
    number: '05',
    title: 'Launch',
    description: 'We deploy, test, optimize, and release your project with precision — ensuring every detail is launch-ready.',
  },
  {
    icon: TrendingUp,
    number: '06',
    title: 'Growth',
    description: 'Post-launch, we analyze, iterate, and scale your digital presence through continuous improvement.',
  },
]

const ProcessStep = ({ step, index, isLast }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const Icon = step.icon
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-12 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
        <span className="text-6xl sm:text-7xl font-bold text-white/5 absolute top-0 -z-10">
          {step.number}
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          <span className="text-gradient mr-2">{step.number}</span>
          {step.title}
        </h3>
        <p className="text-base text-white/60 leading-relaxed max-w-md ml-auto mr-0">
          {step.description}
        </p>
      </div>

      <div className="relative flex-shrink-0">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-neon-orange via-neon-pink to-neon-purple flex items-center justify-center shadow-neon-pink z-10 relative">
          <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
        </div>
        {!isLast && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-16 md:h-24 bg-gradient-to-b from-neon-pink to-transparent" />
        )}
      </div>

      <div className="flex-1 hidden md:block" />
    </motion.div>
  )
}

const Process = () => {
  return (
    <section id="process" className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 xl:px-12" aria-labelledby="process-heading">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Our Process"
          title="From vision to velocity in six strategic steps"
          description="Our proven methodology keeps complex projects clear, creative, and consistently excellent."
          align="center"
        />
        <div id="process-heading" className="sr-only">Our Process</div>

        <div className="relative mt-16 sm:mt-24 space-y-16 md:space-y-24">
          {steps.map((step, index) => (
            <ProcessStep
              key={step.title}
              step={step}
              index={index}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
