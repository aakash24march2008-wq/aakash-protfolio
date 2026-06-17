import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub } from 'react-icons/fa'
import { HiPaperAirplane } from 'react-icons/hi'
import { contactInfo } from '../data/portfolioData'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'

const contactItems = [
  { icon: FaEnvelope, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { icon: FaPhone, label: 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
  { icon: FaLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/aakash-p', href: contactInfo.linkedin },
  { icon: FaGithub, label: 'GitHub', value: 'github.com/aakash-p', href: contactInfo.github },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address'
    }
    if (!form.subject.trim()) newErrors.subject = 'Subject is required'
    if (!form.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSubmitted(false), 4000)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  return (
    <section id="contact" className="relative">
      <div className="section-container">
        <SectionHeading
          title="Contact"
          subtitle="Let's connect — I'd love to hear from you"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <ScrollReveal>
            <div className="space-y-4">
              {contactItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Email' || item.label === 'Phone' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="glass-card p-5 flex items-center gap-4 no-underline"
                  whileHover={{ x: 5 }}
                  style={{ color: 'var(--text-primary)' }}
                >
                  <div className="p-3 rounded-xl"
                    style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))' }}
                  >
                    <item.icon className="text-xl text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                      {item.label}
                    </p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8" noValidate>
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border text-sm transition-colors"
                    style={{
                      background: 'var(--bg-primary)',
                      borderColor: errors.name ? '#ef4444' : 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-red-400 text-xs mt-1" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border text-sm"
                    style={{
                      background: 'var(--bg-primary)',
                      borderColor: errors.email ? '#ef4444' : 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1" role="alert">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-1.5">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border text-sm"
                    style={{
                      background: 'var(--bg-primary)',
                      borderColor: errors.subject ? '#ef4444' : 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                    aria-invalid={!!errors.subject}
                  />
                  {errors.subject && (
                    <p className="text-red-400 text-xs mt-1" role="alert">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border text-sm resize-none"
                    style={{
                      background: 'var(--bg-primary)',
                      borderColor: errors.message ? '#ef4444' : 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1" role="alert">{errors.message}</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  className="btn-primary w-full justify-center"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <HiPaperAirplane />
                  Send Message
                </motion.button>

                {submitted && (
                  <motion.p
                    className="text-center text-green-400 text-sm"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                  >
                    Message sent successfully! I&apos;ll get back to you soon.
                  </motion.p>
                )}
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
