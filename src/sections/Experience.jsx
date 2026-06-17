import { motion } from 'framer-motion'
import { HiAcademicCap, HiBookOpen, HiCalendar } from 'react-icons/hi'
import { experienceTimeline } from '../data/portfolioData'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'

const typeIcons = {
  academic: HiAcademicCap,
  learning: HiBookOpen,
  events: HiCalendar,
}

const typeColors = {
  academic: 'text-blue-400',
  learning: 'text-purple-400',
  events: 'text-cyan-400',
}

export default function Experience() {
  return (
    <section id="experience" className="relative">
      <div className="section-container">
        <SectionHeading
          title="Experience"
          subtitle="My academic journey and professional growth"
        />

        <div className="relative max-w-3xl mx-auto">
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
            style={{ background: 'linear-gradient(180deg, #3b82f6, #8b5cf6, #06b6d4)' }}
          />

          {experienceTimeline.map((item, i) => {
            const Icon = typeIcons[item.type]
            const isLeft = i % 2 === 0

            return (
              <ScrollReveal key={item.title} delay={i * 0.15}>
                <div className={`relative flex items-center mb-10 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`hidden md:block w-1/2 ${isLeft ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                    <span className="text-sm font-medium text-blue-400">{item.period}</span>
                  </div>

                  <motion.div
                    className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 w-12 h-12 rounded-full flex items-center justify-center glass-card"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Icon className={`text-xl ${typeColors[item.type]}`} />
                  </motion.div>

                  <div className={`ml-20 md:ml-0 md:w-1/2 ${isLeft ? 'md:pl-12' : 'md:pr-12'}`}>
                    <motion.div
                      className="glass-card p-6"
                      whileHover={{ y: -3 }}
                    >
                      <span className="md:hidden text-sm font-medium text-blue-400">{item.period}</span>
                      <h3 className="text-lg font-bold mt-1 mb-1">{item.title}</h3>
                      <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                        {item.org}
                      </p>
                      <ul className="space-y-2">
                        {item.items.map((point) => (
                          <li
                            key={point}
                            className="text-sm flex items-start gap-2"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <span className="text-blue-400 mt-1">▸</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
