import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { testimonials } from '../data/testimonials'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section
      id="testimonials"
      ref={ref}
      className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 xl:px-12"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Testimonials"
          title="What our partners say"
          description="We measure success by the trust our clients place in us and the results we create together."
          align="center"
        />
        <div id="testimonials-heading" className="sr-only">Testimonials</div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-12 sm:mt-16"
        >
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-neon-orange/20">
            <Quote className="w-16 h-16 sm:w-24 sm:h-24" />
          </div>

          <div className="relative p-6 sm:p-10 lg:p-16 rounded-3xl bg-glass border border-white/10 min-h-[320px] sm:min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <p className="text-lg sm:text-xl lg:text-2xl text-white leading-relaxed mb-8 max-w-3xl mx-auto">
                  {testimonials[currentIndex].quote}
                </p>
                <div className="flex items-center justify-center gap-4">
                  <img
                    src={testimonials[currentIndex].avatar}
                    alt={testimonials[currentIndex].name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-neon-orange/30"
                    loading="lazy"
                    width="56"
                    height="56"
                  />
                  <div className="text-left">
                    <div className="text-lg font-bold text-white">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-sm text-neon-orange">
                      {testimonials[currentIndex].role}
                    </div>
                    <div className="text-xs text-white/50">
                      {testimonials[currentIndex].company}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              onClick={prev}
              className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-glass border border-white/10 text-white hover:bg-white/10 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button
              onClick={next}
              className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-glass border border-white/10 text-white hover:bg-white/10 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-gradient-to-r from-neon-orange to-neon-pink'
                    : 'bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === currentIndex ? 'true' : undefined}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
