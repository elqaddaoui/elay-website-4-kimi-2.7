import { motion } from 'framer-motion'
import RevealOnScroll from './RevealOnScroll'

const SectionHeader = ({ eyebrow, title, description, align = 'center', gradient = true }) => {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }

  return (
    <div className={`flex flex-col gap-4 mb-12 md:mb-16 lg:mb-20 ${alignClasses[align]}`}>
      <RevealOnScroll>
        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-neon-orange">
          <span className="w-8 h-[2px] bg-gradient-to-r from-neon-orange to-neon-pink" />
          {eyebrow}
        </span>
      </RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <h2 className={`text-display-md font-bold max-w-4xl ${gradient ? 'text-gradient' : 'text-white'}`}>
          {title}
        </h2>
      </RevealOnScroll>
      {description && (
        <RevealOnScroll delay={0.2}>
          <p className="text-base sm:text-lg text-white/60 max-w-2xl leading-relaxed">
            {description}
          </p>
        </RevealOnScroll>
      )}
    </div>
  )
}

export default SectionHeader
