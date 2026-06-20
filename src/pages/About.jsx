import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Award, Users, Globe, Target } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import RevealOnScroll from '../components/RevealOnScroll'

const values = [
  {
    icon: Target,
    title: 'Purpose-Driven',
    description: 'Every pixel serves a business objective. We design with intent and measure by impact.',
  },
  {
    icon: Award,
    title: 'Obsessive Quality',
    description: 'We refuse to ship anything less than exceptional. Craftsmanship is our baseline.',
  },
  {
    icon: Users,
    title: 'True Partnership',
    description: 'We embed ourselves in your vision and become an extension of your team.',
  },
  {
    icon: Globe,
    title: 'Global Vision',
    description: 'Based in Morocco, delivering world-class work for clients across continents.',
  },
]

const About = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50])

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 xl:px-12 overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <SectionHeader
              eyebrow="About Us"
              title="We are architects of the digital future"
              description="Founded in Morocco, ELAY DIGITAL has grown into a creative force trusted by brands that refuse to be average."
              align="left"
            />
            <div className="space-y-6 text-base sm:text-lg text-white/60 leading-relaxed">
              <RevealOnScroll delay={0.1}>
                <p>
                  We believe the brands that will own the next decade are the ones building
                  immersive, technology-driven experiences today. Our team unites strategists,
                  designers, developers, motion artists, and marketers under one mission: to create
                  digital work that moves people and moves markets.
                </p>
              </RevealOnScroll>
              <RevealOnScroll delay={0.2}>
                <p>
                  From luxury e-commerce platforms to cinematic brand films, from social media
                  ecosystems to spatial interior visualizations, we approach every challenge with
                  curiosity, precision, and a relentless pursuit of the extraordinary.
                </p>
              </RevealOnScroll>
              <RevealOnScroll delay={0.3}>
                <p className="text-white font-medium">
                  We don't just deliver projects. We build the digital assets that define brands.
                </p>
              </RevealOnScroll>
            </div>
          </div>

          <div className="relative">
            <motion.div
              className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-neon-orange/20 blur-[100px]"
              style={{ y: y1 }}
              aria-hidden="true"
            />
            <motion.div
              className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-neon-purple/20 blur-[100px]"
              style={{ y: y2 }}
              aria-hidden="true"
            />
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <RevealOnScroll key={value.title} delay={0.1 * index}>
                    <div className="group p-6 rounded-2xl bg-glass border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-neon-orange to-neon-pink w-fit mb-4 shadow-neon-orange">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                      <p className="text-sm text-white/60 leading-relaxed">{value.description}</p>
                    </div>
                  </RevealOnScroll>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
