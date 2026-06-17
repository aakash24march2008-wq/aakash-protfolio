import AnimatedCounter from '../components/AnimatedCounter'
import { useInView } from 'react-intersection-observer'
import {
  HiStar,
  HiCollection,
  HiBriefcase,
  HiBadgeCheck,
  HiCode,
  HiClock,
} from 'react-icons/hi'
import { dashboardKPIs } from '../data/portfolioData'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'

const kpiIcons = {
  skills: HiStar,
  projects: HiCollection,
  internship: HiBriefcase,
  cert: HiBadgeCheck,
  github: HiCode,
  learning: HiClock,
}

function KPICard({ kpi, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })
  const Icon = kpiIcons[kpi.icon]

  return (
    <ScrollReveal delay={index * 0.08}>
      <div ref={ref} className="glass-card p-6 relative overflow-hidden group">
        <div
          className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity"
          style={{ background: '#3b82f6' }}
        />
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-xl"
            style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))' }}
          >
            <Icon className="text-2xl text-blue-400" />
          </div>
        </div>
        <div className="text-3xl font-bold gradient-text mb-1">
          {inView ? (
            <AnimatedCounter end={kpi.value} duration={2.5} suffix={kpi.suffix} />
          ) : (
            `0${kpi.suffix}`
          )}
        </div>
        <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          {kpi.label}
        </p>
      </div>
    </ScrollReveal>
  )
}

export default function Dashboard() {
  return (
    <section id="dashboard" className="relative">
      <div className="section-container">
        <SectionHeading
          title="Professional Dashboard"
          subtitle="A snapshot of my technical journey and achievements"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {dashboardKPIs.map((kpi, i) => (
            <KPICard key={kpi.label} kpi={kpi} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
