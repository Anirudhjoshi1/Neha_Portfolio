import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import Counter from './Counter'
import { Quote } from 'lucide-react'
import { ABOUT_CARDS, STATS, PROFILE } from '../data/content'
import { ICONS } from '../utils/icons'
import { accentAt } from '../utils/accents'
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from '../utils/motion'

/**
 * About — glassmorphism value cards describing Niharika's HR mindset,
 * plus a strip of animated counters.
 */
export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="About Me"
          title="A people-first approach to HR"
          subtitle="What drives me as an aspiring Human Resource professional."
        />

        {/* Career objective callout */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="glass mx-auto mt-10 flex max-w-3xl items-start gap-4 rounded-3xl p-6 sm:p-7"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-white shadow-soft">
            <Quote size={20} />
          </span>
          <p className="text-base leading-relaxed text-navy-600 dark:text-navy-200">
            {PROFILE.objective}
          </p>
        </motion.div>

        {/* Value cards — bento grid (varied footprints on lg+) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-6"
        >
          {ABOUT_CARDS.map((card, idx) => {
            const Icon = ICONS[card.icon]
            const accent = accentAt(idx)
            // Featured card uses its accent gradient as a full fill; the rest are glass.
            const surface = card.featured
              ? `bg-gradient-to-br ${accent.tile} text-white`
              : 'glass'
            const bodyTone = card.featured
              ? 'text-white/85'
              : 'text-navy-500 dark:text-navy-300'
            const iconTile = card.featured
              ? 'bg-white/20 text-white backdrop-blur-sm'
              : `bg-gradient-to-br ${accent.tile} text-white`

            return (
              <motion.article
                key={card.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl p-7 transition-shadow duration-300 hover:shadow-soft-lg ${surface} ${card.span}`}
              >
                {/* Decorative blob inside the larger cards */}
                <span
                  className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition-opacity duration-500 ${
                    card.featured ? 'bg-white/20' : 'bg-lavender-300/30'
                  } opacity-0 group-hover:opacity-100`}
                />

                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl shadow-soft transition-transform duration-300 group-hover:scale-110 ${iconTile}`}
                >
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {card.title}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${bodyTone}`}>
                  {card.text}
                </p>
              </motion.article>
            )
          })}
        </motion.div>

        {/* Animated counters */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-2 gap-5 rounded-3xl glass p-8 md:grid-cols-4"
        >
          {STATS.map((stat) => (
            <motion.div key={stat.label} variants={scaleIn} className="text-center">
              <p className="font-display text-3xl font-extrabold text-gradient sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm font-medium text-navy-500 dark:text-navy-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
