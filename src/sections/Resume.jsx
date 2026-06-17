import { motion } from 'framer-motion'
import { HiDownload, HiEye, HiDocumentText } from 'react-icons/hi'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'

export default function Resume() {
  return (
    <section id="resume" className="relative">
      <div className="section-container">
        <SectionHeading
          title="Resume"
          subtitle="Download or view my professional resume"
        />

        <ScrollReveal>
          <motion.div
            className="glass-card p-8 md:p-10 max-w-2xl mx-auto"
            whileHover={{ y: -4 }}
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative group">
                <div
                  className="w-48 h-64 rounded-xl overflow-hidden border-2 transition-all group-hover:border-blue-400"
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  <div
                    className="w-full h-full flex flex-col items-center justify-center p-6"
                    style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))' }}
                  >
                    <HiDocumentText className="text-6xl text-blue-400 mb-4" />
                    <p className="font-bold text-center">Aakash P</p>
                    <p className="text-xs text-center mt-1" style={{ color: 'var(--text-secondary)' }}>
                      Resume 2026
                    </p>
                    <div className="mt-4 space-y-1 w-full">
                      <div className="h-1.5 rounded-full w-full" style={{ background: 'var(--border-color)' }} />
                      <div className="h-1.5 rounded-full w-3/4" style={{ background: 'var(--border-color)' }} />
                      <div className="h-1.5 rounded-full w-5/6" style={{ background: 'var(--border-color)' }} />
                      <div className="h-1.5 rounded-full w-2/3" style={{ background: 'var(--border-color)' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center md:text-left flex-1">
                <h3 className="text-2xl font-bold mb-3">Aakash P — Resume</h3>
                <p className="mb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  A comprehensive overview of my education, skills, internship experience,
                  projects, and certifications. Perfect for recruiters and hiring managers.
                </p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <a href="/resume.pdf" download className="btn-primary">
                    <HiDownload />
                    Download PDF
                  </a>
                  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <HiEye />
                    View Resume
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}
