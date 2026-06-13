import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Cpu, Heart } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Counter from './Counter'
import { TECHNICAL_SKILLS, SOFT_SKILLS } from '../data/content'
import { ICONS } from '../utils/icons'
import { accentAt } from '../utils/accents'
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motion'

/**
 * Skills — an interactive showcase built around animated circular
 * progress rings. A sliding gradient tab switches between Technical and
 * Soft skill sets, and each ring tilts in 3D toward the cursor.
 */
const TABS = [
  { key: 'technical', label: 'Technical', icon: Cpu, skills: TECHNICAL_SKILLS },
  { key: 'soft', label: 'Soft Skills', icon: Heart, skills: SOFT_SKILLS },
]

export default function Skills() {
  const [active, setActive] = useState('technical')
  const current = TABS.find((t) => t.key === active)

  return (
    <section id="skills" className="section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="Skills"
          title="Capabilities I bring to the table"
          subtitle="A blend of practical technical tools and people-centric soft skills."
        />

        {/* Tab switcher with sliding gradient pill */}
        <div className="mt-12 flex justify-center">
          <div className="glass inline-flex gap-1 rounded-full p-1.5">
            {TABS.map((tab) => {
              const isActive = tab.key === active
              const Icon = tab.icon
              return (
                <button
                  key={tab.key}
                  onClick={() => setActive(tab.key)}
                  className="relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:px-7"
                >
                  {isActive && (
                    <motion.span
                      layoutId="skillTab"
                      className="absolute inset-0 rounded-full bg-gradient-brand shadow-soft"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span
                    className={`relative z-10 flex items-center gap-2 ${
                      isActive
                        ? 'text-white'
                        : 'text-navy-600 dark:text-navy-200'
                    }`}
                  >
                    <Icon size={16} /> {tab.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Ring grid — cross-fades + reflows when the tab changes */}
        <div className="mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
              className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:gap-8"
            >
              {current.skills.map((skill, i) => (
                <SkillRing key={skill.name} skill={skill} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/**
 * SkillRing — animated SVG donut with a gradient stroke, count-up
 * percentage, and a cursor-driven 3D tilt.
 */
function SkillRing({ skill, index }) {
  const SIZE = 150
  const STROKE = 12
  const radius = (SIZE - STROKE) / 2
  const circumference = 2 * Math.PI * radius
  const gradId = `ring-grad-${skill.name.replace(/[^a-z0-9]/gi, '')}`
  const accent = accentAt(index)

  const Icon = ICONS[skill.icon]

  // Reveal trigger for the stroke + counter
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  // 3D tilt: track pointer and map to rotation, smoothed by springs
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 })
  const glowX = useTransform(ry, [-12, 12], ['0%', '100%'])
  const glowY = useTransform(rx, [12, -12], ['0%', '100%'])

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    ry.set(px * 24)
    rx.set(-py * 24)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }}
      className="group relative flex flex-col items-center rounded-3xl glass p-6 [transform-style:preserve-3d]"
    >
      {/* Cursor-following glow */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([x, y]) =>
              `radial-gradient(180px circle at ${x} ${y}, rgba(156,128,230,0.28), transparent 70%)`
          ),
        }}
      />

      {/* Ring */}
      <div
        className="relative"
        style={{ width: SIZE, height: SIZE, transform: 'translateZ(40px)' }}
      >
        <svg width={SIZE} height={SIZE} className="-rotate-90">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accent.from} />
              <stop offset="100%" stopColor={accent.to} />
            </linearGradient>
          </defs>
          {/* Track */}
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={radius}
            fill="none"
            strokeWidth={STROKE}
            className="stroke-navy-100 dark:stroke-navy-800"
          />
          {/* Progress */}
          <motion.circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={radius}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={
              inView
                ? { strokeDashoffset: circumference - (skill.level / 100) * circumference }
                : {}
            }
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${accent.tile} text-white shadow-soft`}>
            <Icon size={18} />
          </span>
          <span className={`mt-1.5 bg-gradient-to-r ${accent.text} bg-clip-text font-display text-2xl font-extrabold text-transparent`}>
            <Counter value={skill.level} suffix="%" />
          </span>
        </div>
      </div>

      {/* Label */}
      <p
        className="mt-4 text-center text-sm font-semibold text-navy-700 dark:text-navy-100"
        style={{ transform: 'translateZ(20px)' }}
      >
        {skill.name}
      </p>
    </motion.div>
  )
}
