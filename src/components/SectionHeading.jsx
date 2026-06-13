import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../utils/motion'

/**
 * SectionHeading — consistent eyebrow + title + subtitle block
 * used at the top of every section.
 */
export default function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base text-navy-500 dark:text-navy-300 md:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
