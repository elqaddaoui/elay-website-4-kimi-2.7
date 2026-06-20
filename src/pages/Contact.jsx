import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, MessageCircle, Mail, MapPin, Send, CheckCircle } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import RevealOnScroll from '../components/RevealOnScroll'

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const contactMethods = [
    {
      icon: Phone,
      label: 'Phone',
      value: '(+212) 0626900460',
      href: 'tel:+212626900460',
      color: 'text-neon-orange',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '(+212) 0708014480',
      href: 'https://wa.me/2120708014480',
      color: 'text-neon-cyan',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@elaydigital.com',
      href: 'mailto:hello@elaydigital.com',
      color: 'text-neon-pink',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Morocco — Serving Global Brands',
      href: '#',
      color: 'text-neon-purple',
    },
  ]

  return (
    <section id="contact" className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 xl:px-12" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something extraordinary"
          description="Tell us about your vision. We'll respond within 24 hours to discuss how we can bring it to life."
          align="center"
        />
        <div id="contact-heading" className="sr-only">Contact Us</div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mt-12 sm:mt-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Start a conversation
            </h3>
            <p className="text-base sm:text-lg text-white/60 leading-relaxed mb-10">
              Whether you need a complete digital transformation, a brand refresh, or a high-performance
              campaign, we're ready to partner with you.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactMethods.map((method, index) => {
                const Icon = method.icon
                return (
                  <a
                    key={method.label}
                    href={method.href}
                    className="group p-5 rounded-2xl bg-glass border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-2.5 rounded-xl bg-white/5 ${method.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm text-white/50 mb-1">{method.label}</div>
                        <div className="text-sm sm:text-base font-medium text-white group-hover:text-neon-orange transition-colors">
                          {method.value}
                        </div>
                      </div>
                    </div>
                  </a>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 sm:p-8 rounded-3xl bg-glass border border-white/10"
          >
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-neon-orange to-neon-pink flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">Message received!</h4>
                <p className="text-white/60">Our team will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-neon-orange/50 focus:ring-1 focus:ring-neon-orange/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-neon-orange/50 focus:ring-1 focus:ring-neon-orange/50 transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-white/80 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formState.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-neon-orange/50 focus:ring-1 focus:ring-neon-orange/50 transition-colors"
                      placeholder="Company name"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-white/80 mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formState.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-neon-orange/50 focus:ring-1 focus:ring-neon-orange/50 transition-colors"
                    >
                      <option value="" className="bg-space-900">Select a service</option>
                      <option value="web-design" className="bg-space-900">Web Design</option>
                      <option value="web-development" className="bg-space-900">Web Development</option>
                      <option value="social-media" className="bg-space-900">Social Media Management</option>
                      <option value="motion" className="bg-space-900">Motion Design</option>
                      <option value="branding" className="bg-space-900">Branding</option>
                      <option value="interior" className="bg-space-900">Interior Design</option>
                      <option value="marketing" className="bg-space-900">Digital Marketing</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-neon-orange/50 focus:ring-1 focus:ring-neon-orange/50 transition-colors resize-none"
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                </div>
                <button
                  type="submit"
                  className="group w-full px-8 py-4 rounded-xl bg-gradient-to-r from-neon-orange via-neon-pink to-neon-purple text-white font-semibold text-base hover:shadow-neon-pink transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
