import { motion } from 'framer-motion'
import {
  HiBadgeCheck,
  HiCheckCircle,
  HiLightningBolt,
  HiTrendingUp,
} from 'react-icons/hi'
import { SiNumpy, SiPandas, SiScikitlearn, SiPython } from 'react-icons/si'
import { internship } from '../data/portfolioData'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'

const libIcons = [
  { name: 'Python', Icon: SiPython, color: '#3776AB' },
  { name: 'NumPy', Icon: SiNumpy, color: '#013243' },
  { name: 'Pandas', Icon: SiPandas, color: '#150458' },
  { name: 'Scikit-learn', Icon: SiScikitlearn, color: '#F7931E' },
]

export default function Internship() {
  return (
    <section id="internship" className="relative">
      <div className="section-container">
        <SectionHeading
          title="Internship"
          subtitle="Hands-on experience in Machine Learning"
        />

        <ScrollReveal>
          <motion.div
            className="glass-card p-8 md:p-10 max-w-4xl mx-auto relative overflow-hidden"
            whileHover={{ boxShadow: '0 0 60px rgba(59, 130, 246, 0.2)' }}
          >
            <div
              className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] opacity-10"
              style={{ background: '#8b5cf6' }}
            />

            <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))', color: '#60a5fa' }}
                  >
                    <HiBadgeCheck className="inline mr-1" />
                    Internship Badge
                  </span>
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {internship.period}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold gradient-text">
                  {internship.role}
                </h3>
                <p className="text-lg mt-1" style={{ color: 'var(--text-secondary)' }}>
                  {internship.company}
                </p>
              </div>
              <div className="flex gap-2">
                {[HiLightningBolt, HiTrendingUp, HiCheckCircle].map((Icon, i) => (
                  <motion.div
                    key={i}
                    className="p-3 rounded-xl glass-card"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Icon className="text-xl text-yellow-400" />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-4 text-blue-400">Responsibilities</h4>
                <ul className="space-y-3">
                  {internship.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <HiCheckCircle className="text-green-400 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4 text-purple-400">Skills Gained</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {internship.skillsGained.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium"
                      style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#a78bfa' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <h4 className="font-semibold mb-3 text-cyan-400">Libraries Used</h4>
                <div className="flex gap-4">
                  {libIcons.map(({ name, Icon, color }) => (
                    <motion.div
                      key={name}
                      className="flex flex-col items-center gap-1"
                      whileHover={{ y: -3 }}
                      title={name}
                    >
                      <Icon className="text-3xl" style={{ color }} />
                      <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}
