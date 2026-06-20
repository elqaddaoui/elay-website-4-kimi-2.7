import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Results', href: '#results' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled ? 'py-3' : 'py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <nav
            className={`flex items-center justify-between rounded-full px-4 sm:px-6 py-3 transition-all duration-500 ${
              isScrolled ? 'bg-glass-dark shadow-glass' : 'bg-transparent'
            }`}
            aria-label="Main navigation"
          >
            <a
              href="#"
              className="flex items-center gap-2 text-lg font-bold tracking-tight"
              onClick={(e) => handleLinkClick(e, '#main-content')}
            >
              <img
                src="https://elaydigital.com/wp-content/uploads/2024/11/OIG4.LqnSCW7Q1erzd0JS-removebg-preview-e1719501477186.webp"
                alt="ELAY DIGITAL logo"
                className="h-8 w-auto"
                loading="eager"
                width="40"
                height="32"
              />
              <span className="hidden sm:inline">
                ELAY <span className="text-gradient">DIGITAL</span>
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-sm font-medium text-white/70 hover:text-white relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-neon-orange to-neon-pink transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <a
                href="tel:+212626900460"
                className="hidden md:flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white"
                aria-label="Call ELAY DIGITAL"
              >
                <Phone className="w-4 h-4 text-neon-orange" />
                <span>(+212) 06 26 90 00 60</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-neon-orange to-neon-pink text-white hover:shadow-neon-pink transition-all duration-300 hover:-translate-y-0.5"
              >
                Start a Project
              </a>
              <button
                className="lg:hidden p-2 text-white"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-space-950/90 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.nav
              className="absolute top-24 left-4 right-4 bg-glass-dark rounded-3xl p-6 shadow-glass"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ul className="flex flex-col gap-4">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="block text-lg font-medium text-white/80 hover:text-white py-2"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href="tel:+212626900460"
                className="flex items-center gap-2 mt-6 pt-6 border-t border-white/10 text-sm font-medium text-white/80"
              >
                <Phone className="w-4 h-4 text-neon-orange" />
                <span>(+212) 06 26 90 00 60</span>
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navigation
