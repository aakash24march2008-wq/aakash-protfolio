import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  HiCode,
  HiGlobe,
  HiChip,
  HiDatabase,
  HiCog,
} from 'react-icons/hi'
import { skillCategories } from '../data/portfolioData'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'

const categoryIcons = {
  code: HiCode,
  web: HiGlobe,
  ml: HiChip,
  database: HiDatabase,
  tools: HiCog,
}

function SkillBar({ skill, delay }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 })

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium">{skill.name}</span>
        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {skill.level}%
        </span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-color)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)' }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative">
      <div className="section-container">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and tools I work with across different domains"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => {
            const Icon = categoryIcons[category.icon]
            return (
              <ScrollReveal key={category.title} delay={i * 0.1}>
                <motion.div
                  className="glass-card p-6 h-full"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 rounded-xl"
                      style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.15))' }}
                    >
                      <Icon className="text-xl text-cyan-400" />
                    </div>
                    <h3 className="text-lg font-semibold">{category.title}</h3>
                  </div>
                  {category.skills.map((skill, j) => (
                    <SkillBar key={skill.name} skill={skill} delay={j * 0.1} />
                  ))}
                </motion.div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
