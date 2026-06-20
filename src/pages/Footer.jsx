import { motion } from 'framer-motion'
import { Instagram, Linkedin, Twitter, Youtube, Dribbble, ArrowUpRight } from 'lucide-react'

const footerLinks = {
  services: [
    { label: 'Web Design', href: '#services' },
    { label: 'Web Development', href: '#services' },
    { label: 'Social Media', href: '#services' },
    { label: 'Motion Design', href: '#services' },
    { label: 'Branding', href: '#services' },
    { label: 'Interior Design', href: '#services' },
    { label: 'Digital Marketing', href: '#services' },
  ],
  company: [
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Results', href: '#results' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
}

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com/elaydigital', label: 'Instagram' },
  { icon: Linkedin, href: 'https://linkedin.com/company/elaydigital', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/elaydigital', label: 'Twitter' },
  { icon: Youtube, href: 'https://youtube.com/elaydigital', label: 'YouTube' },
  { icon: Dribbble, href: 'https://dribbble.com/elaydigital', label: 'Dribbble' },
]

const Footer = () => {
  const handleLinkClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative pt-24 sm:pt-32 pb-8 px-4 sm:px-6 lg:px-8 xl:px-12 border-t border-white/10" aria-labelledby="footer-heading">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-5">
            <a href="#" className="inline-flex items-center gap-3 text-2xl font-bold mb-6">
              <img
                src="https://elaydigital.com/wp-content/uploads/2024/11/OIG4.LqnSCW7Q1erzd0JS-removebg-preview-e1719501477186.webp"
                alt="ELAY DIGITAL"
                className="h-10 w-auto"
                loading="lazy"
                width="50"
                height="40"
              />
              <span>
                ELAY <span className="text-gradient">DIGITAL</span>
              </span>
            </a>
            <p className="text-base text-white/60 leading-relaxed max-w-md mb-8">
              Premium creative technology agency crafting futuristic digital experiences for ambitious brands across the globe.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact</h3>
              <ul className="space-y-3">
                <li>
                  <a href="tel:+212626900460" className="text-sm text-white/60 hover:text-white transition-colors">
                    (+212) 0626900460
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/2120708014480" className="text-sm text-white/60 hover:text-white transition-colors">
                    WhatsApp: (+212) 0708014480
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@elaydigital.com" className="text-sm text-white/60 hover:text-white transition-colors">
                    hello@elaydigital.com
                  </a>
                </li>
                <li className="text-sm text-white/60">Morocco</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} ELAY DIGITAL. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footerLinks.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-white/40 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="group inline-flex items-center gap-3 text-3xl sm:text-4xl md:text-5xl font-bold text-white/20 hover:text-white transition-colors duration-500"
          >
            Let's create something legendary
            <ArrowUpRight className="w-8 h-8 sm:w-10 sm:h-10 text-neon-orange opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
