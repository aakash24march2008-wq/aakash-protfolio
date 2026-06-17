import { motion } from 'framer-motion'
import {
  HiLightBulb,
  HiAcademicCap,
  HiUserGroup,
  HiChartBar,
  HiRefresh,
  HiFlag,
} from 'react-icons/hi'
import { aboutHighlights } from '../data/portfolioData'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'

const iconMap = {
  problem: HiLightBulb,
  learner: HiAcademicCap,
  team: HiUserGroup,
  analytical: HiChartBar,
  adaptable: HiRefresh,
}

export default function About() {
  return (
    <section id="about" className="relative">
      <div className="section-container">
        <SectionHeading title="About Me" subtitle="Get to know more about who I am and what drives me" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <ScrollReveal>
            <div className="glass-card p-8 h-full">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <HiUserGroup className="text-blue-400" />
                Who I Am
              </h3>
              <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                I am a Computer Science Engineering student with a strong interest in Machine
                Learning, Artificial Intelligence, and Data Analytics.
              </p>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                I enjoy solving real-world problems through technology and continuously learning
                modern tools and frameworks.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="glass-card p-8 h-full">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <HiFlag className="text-purple-400" />
                Career Objective
              </h3>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Seeking opportunities to contribute to innovative projects while enhancing my
                expertise in AI, Machine Learning, Software Development, and Data Science.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {aboutHighlights.map((item, i) => {
            const Icon = iconMap[item.icon]
            return (
              <ScrollReveal key={item.title} delay={i * 0.08}>
                <motion.div
                  className="glass-card p-6 text-center h-full"
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))' }}
                  >
                    <Icon className="text-2xl text-blue-400" />
                  </div>
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {item.desc}
                  </p>
                </motion.div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
