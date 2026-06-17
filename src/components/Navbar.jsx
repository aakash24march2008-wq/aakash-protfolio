import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { navLinks } from '../data/portfolioData'
import { useActiveSection, scrollToSection } from '../hooks/useActiveSection'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeSection = useActiveSection()

  const handleNav = (id) => {
    scrollToSection(id)
    setMobileOpen(false)
  }

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
    >
      <div className="max-w-6xl mx-auto glass-card px-6 py-3 flex items-center justify-between">
        <button
          onClick={() => handleNav('home')}
          className="text-xl font-bold font-[family-name:var(--font-display)] gradient-text cursor-pointer bg-transparent border-none"
          aria-label="Go to home"
        >
          Aakash P
        </button>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer border-none bg-transparent ${
                activeSection === link.id
                  ? 'text-blue-400 bg-blue-500/10'
                  : 'hover:text-blue-400'
              }`}
              style={{ color: activeSection === link.id ? undefined : 'var(--text-secondary)' }}
              aria-current={activeSection === link.id ? 'page' : undefined}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            className="lg:hidden p-2 rounded-lg glass-card cursor-pointer border-none"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <HiX className="text-xl" /> : <HiMenuAlt3 className="text-xl" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden mt-2 max-w-6xl mx-auto glass-card p-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`px-4 py-3 text-left text-sm font-medium rounded-lg transition-all cursor-pointer border-none bg-transparent ${
                    activeSection === link.id ? 'text-blue-400 bg-blue-500/10' : ''
                  }`}
                  style={{ color: activeSection === link.id ? undefined : 'var(--text-secondary)' }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
