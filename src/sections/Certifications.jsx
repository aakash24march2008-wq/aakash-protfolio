import { motion } from 'framer-motion'
import { HiBadgeCheck, HiExternalLink } from 'react-icons/hi'
import { certifications } from '../data/portfolioData'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'

export default function Certifications() {
  return (
    <section id="certifications" className="relative">
      <div className="section-container">
        <SectionHeading
          title="Certifications"
          subtitle="Professional certifications and courses completed"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, i) => (
            <ScrollReveal key={cert.name} delay={i * 0.1}>
              <motion.div
                className="glass-card p-6 h-full flex flex-col"
                whileHover={{ y: -5, borderColor: 'rgba(59, 130, 246, 0.3)' }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(6,182,212,0.2))' }}
                >
                  <HiBadgeCheck className="text-2xl text-cyan-400" />
                </div>

                <h3 className="font-bold mb-2 leading-snug">{cert.name}</h3>
                <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>
                  {cert.org}
                </p>
                <p className="text-xs mb-5 text-blue-400">{cert.date}</p>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary !py-2 !px-4 text-sm mt-auto justify-center"
                >
                  <HiExternalLink />
                  View Certificate
                </a>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
