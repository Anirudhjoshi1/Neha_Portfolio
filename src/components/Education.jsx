import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { MapPin, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { EDUCATION } from '../data/content'
import { ICONS } from '../utils/icons'
import { accentAt } from '../utils/accents'
import { fadeUp, viewportOnce } from '../utils/motion'

/**
 * Education — animated vertical timeline, ordered latest-first.
 * A gradient spine fills as the user scrolls; cards alternate sides on
 * desktop while the opposite side carries a large period label so the
 * layout never feels empty.
 */
export default function Education() {
  const timelineRef = useRef(null)

  // Drive the spine fill from this section's scroll progress
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  })
  const fillScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <section id="education" className="section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="Education"
          title="My academic journey"
          subtitle="From specializing in Human Resource Management back to where the foundations were built."
        />

        <div ref={timelineRef} className="relative mx-auto mt-16 max-w-4xl">
          {/* Spine track */}
          <div className="absolute left-6 top-0 h-full w-1 -translate-x-1/2 rounded-full bg-navy-100 dark:bg-navy-800 md:left-1/2" />
          {/* Animated multi-color gradient fill */}
          <motion.div
            style={{ scaleY: fillScale }}
            className="absolute left-6 top-0 h-full w-1 origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-violet-500 via-blue-500 to-emerald-500 md:left-1/2"
          />

          {/* "Present" cap at the top */}
          <div className="relative mb-10 flex justify-start md:justify-center">
            <span className="ml-6 -translate-x-1/2 rounded-full bg-gradient-brand px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-soft md:ml-0">
              Present
            </span>
          </div>

          <ul className="space-y-10 md:space-y-4">
            {EDUCATION.map((item, i) => (
              <TimelineItem key={`${item.school}-${i}`} item={item} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function TimelineItem({ item, index }) {
  const Icon = ICONS[item.icon]
  const accent = accentAt(index)
  const isLeft = index % 2 === 0
  const isCurrent = item.status === 'Current'

  return (
    <li className="relative md:min-h-[8.5rem]">
      <div
        className={`flex items-stretch ${
          isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
        }`}
      >
        {/* ---- Node on the spine ---- */}
        <span className="absolute left-6 top-2 z-10 -translate-x-1/2 md:left-1/2">
          {/* Pulsing halo for the current milestone */}
          {isCurrent && (
            <motion.span
              className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${accent.tile}`}
              animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          <span className={`relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${accent.tile} text-white shadow-soft ring-4 ring-cloud dark:ring-navy-950`}>
            <Icon size={20} />
          </span>
        </span>

        {/* ---- Card ---- */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          whileHover={{ y: -4 }}
          className={`ml-20 w-full md:ml-0 md:w-1/2 ${
            isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'
          }`}
        >
          <div className="glass relative overflow-hidden rounded-3xl p-6 transition-shadow duration-300 hover:shadow-soft-lg sm:p-7">
            {/* Decorative corner glow */}
            <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-lavender-300/30 blur-2xl" />

            {/* Status + score chips */}
            <div
              className={`flex flex-wrap items-center gap-2 ${
                isLeft ? 'md:justify-end' : ''
              }`}
            >
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                  isCurrent ? `bg-gradient-to-br ${accent.tile} text-white` : accent.soft
                }`}
              >
                {isCurrent && <Sparkles size={12} />} {item.status}
              </span>
              {item.score && (
                <span className="rounded-full border border-navy-200 px-3 py-1 text-xs font-bold text-navy-600 dark:border-navy-700 dark:text-navy-200">
                  {item.score}
                </span>
              )}
            </div>

            <p className={`mt-3 inline-block bg-gradient-to-r ${accent.text} bg-clip-text text-xs font-bold uppercase tracking-wider text-transparent`}>
              {item.period}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold leading-snug">
              {item.degree}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-navy-600 dark:text-navy-200">
              {item.school}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
              {item.description}
            </p>

            <div
              className={`mt-4 flex items-center gap-1.5 text-xs text-navy-400 dark:text-navy-400 ${
                isLeft ? 'md:justify-end' : ''
              }`}
            >
              <MapPin size={13} /> {item.location}
            </div>
          </div>
        </motion.div>

        {/* ---- Opposite side: large period label (desktop only) ---- */}
        <div
          className={`hidden w-1/2 items-center md:flex ${
            isLeft ? 'justify-start pl-12' : 'justify-end pr-12 text-right'
          }`}
        >
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <p className="font-display text-5xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_theme(colors.lavender.300)] dark:[-webkit-text-stroke:1.5px_theme(colors.navy.700)]">
              {item.period.split(' ')[0]}
            </p>
            <p className="mt-1 text-sm font-medium text-navy-400 dark:text-navy-500">
              {isCurrent ? 'In progress' : 'Completed'}
            </p>
          </motion.div>
        </div>
      </div>
    </li>
  )
}
