import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef } from 'react'
import {
  Palette,
  Code2,
  Share2,
  Clapperboard,
  Fingerprint,
  Sofa,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import RevealOnScroll from '../components/RevealOnScroll'

const services = [
  {
    icon: Palette,
    title: 'Web Design',
    description: 'We craft visually stunning, conversion-focused interfaces that communicate prestige and guide users effortlessly toward action.',
    color: 'from-neon-orange to-neon-pink',
    features: ['UI/UX Design', 'Responsive Design', 'Design Systems', 'Prototyping'],
  },
  {
    icon: Code2,
    title: 'Web Development',
    description: 'High-performance websites and applications built with modern architecture, clean code, and scalable infrastructure.',
    color: 'from-neon-pink to-neon-purple',
    features: ['React / Next.js', 'Headless CMS', 'E-Commerce', 'API Integration'],
  },
  {
    icon: Share2,
    title: 'Social Media Management',
    description: 'Strategic content creation, community management, and paid campaigns that grow your audience and drive engagement.',
    color: 'from-neon-purple to-neon-blue',
    features: ['Content Strategy', 'Community Growth', 'Paid Ads', 'Analytics'],
  },
  {
    icon: Clapperboard,
    title: 'Motion Design',
    description: 'Cinematic motion graphics, scroll animations, and video content that bring brands to life with emotional impact.',
    color: 'from-neon-blue to-neon-cyan',
    features: ['2D / 3D Motion', 'Video Production', 'Micro-interactions', 'Brand Films'],
  },
  {
    icon: Fingerprint,
    title: 'Branding',
    description: 'Distinctive brand identities, visual systems, and messaging frameworks that position you as a category leader.',
    color: 'from-neon-cyan to-neon-orange',
    features: ['Logo Design', 'Brand Strategy', 'Visual Identity', 'Guidelines'],
  },
  {
    icon: Sofa,
    title: 'Interior Design',
    description: 'Immersive spatial experiences and digital visualizations for hospitality, retail, and residential environments.',
    color: 'from-neon-orange to-neon-purple',
    features: ['3D Visualization', 'Space Planning', 'Material Selection', 'Styling'],
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    description: 'Data-driven growth strategies spanning SEO, SEM, email, and conversion optimization to maximize your ROI.',
    color: 'from-neon-pink to-neon-blue',
    features: ['SEO / SEM', 'Email Marketing', 'CRO', 'Analytics & Reporting'],
  },
]

const ServiceCard = ({ service, index }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = service.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative p-6 sm:p-8 rounded-3xl bg-glass border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-500"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
      <div className="relative z-10">
        <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${service.color} mb-6 shadow-lg`}>
          <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 flex items-center gap-2">
          {service.title}
          <ArrowUpRight className="w-5 h-5 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300 text-neon-orange" />
        </h3>
        <p className="text-sm sm:text-base text-white/60 leading-relaxed mb-6">
          {service.description}
        </p>
        <ul className="flex flex-wrap gap-2">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-white/70 border border-white/10"
            >
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

const Services = () => {
  return (
    <section id="services" className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 xl:px-12" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="What We Do"
          title="Creative technology built for ambitious brands"
          description="We combine design thinking, technical excellence, and marketing intelligence to deliver digital experiences that define markets."
          align="center"
        />
        <div id="services-heading" className="sr-only">Our Services</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
