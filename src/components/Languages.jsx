import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { LANGUAGES } from '../data/content'
import { ACCENTS } from '../utils/accents'
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motion'

// English → blue, Hindi → amber
const LANG_ACCENTS = [ACCENTS[1], ACCENTS[3]]

/**
 * Languages — rich proficiency cards. Each language shows a native
 * greeting, an animated fluency bar, and Speaking / Reading / Writing
 * dot ratings.
 */
export default function Languages() {
  return (
    <section id="languages" className="section-pad pt-0">
      <div className="container-x">
        <SectionHeading
          eyebrow="Languages"
          title="Languages I speak"
          subtitle="Communicating confidently across cultures and contexts."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2"
        >
          {LANGUAGES.map((lang, i) => (
            <LanguageCard
              key={lang.name}
              lang={lang}
              accent={LANG_ACCENTS[i] ?? ACCENTS[i]}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function LanguageCard({ lang, accent }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -6 }}
      className="glass group relative overflow-hidden rounded-3xl p-7 transition-shadow duration-300 hover:shadow-soft-lg"
    >
      {/* Decorative corner glow */}
      <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-lavender-300/30 blur-2xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60" />

      {/* Header: icon + name + native greeting */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${accent.tile} text-white shadow-soft transition-transform duration-300 group-hover:scale-110`}>
            <Globe size={22} />
          </span>
          <div>
            <h3 className="font-display text-xl font-bold">{lang.name}</h3>
            <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-bold ${accent.soft}`}>
              {lang.level}
            </span>
          </div>
        </div>
        <span className={`bg-gradient-to-r ${accent.text} bg-clip-text font-display text-2xl font-bold text-transparent`}>
          {lang.greeting}
        </span>
      </div>

      {/* Fluency bar */}
      <div className="mt-6">
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
          <span className="text-navy-600 dark:text-navy-200">Fluency</span>
          <span className={`bg-gradient-to-r ${accent.text} bg-clip-text font-bold text-transparent`}>
            {lang.proficiency}%
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-navy-100 dark:bg-navy-800">
          <motion.div
            className={`h-full rounded-full bg-gradient-to-r ${accent.tile}`}
            initial={{ width: 0 }}
            whileInView={{ width: `${lang.proficiency}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {/* Skill breakdown */}
      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-navy-100 pt-5 dark:border-navy-800">
        {Object.entries(lang.skills).map(([skill, rating]) => (
          <div key={skill} className="text-center">
            <p className="text-xs font-medium text-navy-500 dark:text-navy-300">
              {skill}
            </p>
            <div className="mt-2 flex justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-1.5 rounded-full ${
                    i < rating
                      ? `bg-gradient-to-r ${accent.tile}`
                      : 'bg-navy-200 dark:bg-navy-700'
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
