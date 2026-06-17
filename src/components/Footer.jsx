import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { HiArrowUp } from 'react-icons/hi'
import { socialLinks, footerLinks } from '../data/portfolioData'
import { scrollToSection } from '../hooks/useActiveSection'

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
}

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t" style={{ borderColor: 'var(--border-color)' }}>
      <div className="section-container !py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold font-[family-name:var(--font-display)] gradient-text mb-3">
              Aakash P
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Machine Learning Enthusiast & Computer Science Engineering Student
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm cursor-pointer border-none bg-transparent transition-colors hover:text-blue-400"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = iconMap[social.icon]
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl glass-card"
                    whileHover={{ scale: 1.1, y: -2 }}
                    aria-label={social.name}
                  >
                    <Icon className="text-lg" />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t" style={{ borderColor: 'var(--border-color)' }}>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Designed & Developed by Aakash P © 2026
          </p>
          <motion.button
            onClick={scrollToTop}
            className="btn-secondary !py-2 !px-4 text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
          >
            <HiArrowUp />
            Back To Top
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
