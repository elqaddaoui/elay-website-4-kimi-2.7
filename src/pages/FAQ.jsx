import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { faqs } from '../data/faqs'

const FAQItem = ({ faq, index, isOpen, onToggle }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="border-b border-white/10 last:border-b-0"
    >
      <button
        onClick={onToggle}
        className="w-full py-6 sm:py-8 flex items-center justify-between text-left gap-4 group"
        aria-expanded={isOpen}
      >
        <span className="text-lg sm:text-xl font-semibold text-white group-hover:text-neon-orange transition-colors">
          {faq.question}
        </span>
        <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'bg-gradient-to-r from-neon-orange to-neon-pink text-white' : 'bg-glass text-white/60'
        }`}>
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="pb-6 sm:pb-8 text-base sm:text-lg text-white/60 leading-relaxed max-w-3xl">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 xl:px-12" aria-labelledby="faq-heading">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="FAQ"
          title="Questions? We have answers."
          description="Everything you need to know before starting your next project with ELAY DIGITAL."
          align="center"
        />
        <div id="faq-heading" className="sr-only">Frequently Asked Questions</div>

        <div className="mt-12 sm:mt-16 bg-glass rounded-3xl border border-white/10 px-6 sm:px-8 lg:px-12">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
