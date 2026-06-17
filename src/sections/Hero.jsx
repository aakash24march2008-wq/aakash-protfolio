import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import AnimatedCounter from '../components/AnimatedCounter'
import { useInView } from 'react-intersection-observer'
import { HiDownload, HiEye, HiMail } from 'react-icons/hi'
import { heroStats } from '../data/portfolioData'
import { scrollToSection } from '../hooks/useActiveSection'
import ScrollReveal from '../components/ScrollReveal'

function TypingAnimation({ texts }) {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = texts[textIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(current.substring(0, charIndex + 1))
          setCharIndex((prev) => prev + 1)
          if (charIndex + 1 === current.length) {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          setDisplayText(current.substring(0, charIndex - 1))
          setCharIndex((prev) => prev - 1)
          if (charIndex === 0) {
            setIsDeleting(false)
            setTextIndex((prev) => (prev + 1) % texts.length)
          }
        }
      },
      isDeleting ? 50 : 100
    )
    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, textIndex, texts])

  return (
    <span>
      {displayText}
      <span className="animate-pulse text-blue-400">|</span>
    </span>
  )
}

function StatCard({ stat, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <ScrollReveal delay={index * 0.1}>
      <div ref={ref} className="glass-card p-6 text-center">
        <div className="text-3xl font-bold gradient-text mb-1">
          {inView ? (
            <AnimatedCounter end={stat.value} duration={2} suffix={stat.suffix} />
          ) : (
            `0${stat.suffix}`
          )}
        </div>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {stat.label}
        </p>
      </div>
    </ScrollReveal>
  )
}

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center relative">
      <div className="section-container w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.p
              className="text-lg mb-4"
              style={{ color: 'var(--text-secondary)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Hello, I&apos;m Aakash 👋
            </motion.p>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-display)] leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <span className="gradient-text">Machine Learning Enthusiast</span>
              <br />
              <span>& Computer Science Student</span>
            </motion.h1>

            <motion.p
              className="text-lg mb-4 leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              Passionate about Artificial Intelligence, Machine Learning, Data Science, and
              Software Development. I enjoy building innovative solutions, exploring emerging
              technologies, and continuously improving my technical skills.
            </motion.p>

            <motion.p
              className="text-base mb-8 h-6"
              style={{ color: 'var(--text-secondary)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <TypingAnimation
                texts={[
                  'Building ML models...',
                  'Exploring AI technologies...',
                  'Solving real-world problems...',
                ]}
              />
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
            >
              <a href="/resume.pdf" download className="btn-primary">
                <HiDownload />
                Download Resume
              </a>
              <button onClick={() => scrollToSection('projects')} className="btn-secondary">
                <HiEye />
                View Projects
              </button>
              <button onClick={() => scrollToSection('contact')} className="btn-secondary">
                <HiMail />
                Contact Me
              </button>
            </motion.div>
          </div>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-30"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)' }}
              />
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-1"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)' }}
              >
                <img
                  src="/profile.svg"
                  alt="Aakash P - Profile Photo"
                  className="w-full h-full rounded-full object-cover"
                  style={{ background: 'var(--bg-secondary)' }}
                />
              </div>
              <motion.div
                className="absolute -bottom-2 -right-2 glass-card px-4 py-2 text-sm font-medium"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎓 CSE Student
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {heroStats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
