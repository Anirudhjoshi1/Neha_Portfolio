import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Images, ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { HOBBIES } from '../data/content'
import { ICONS } from '../utils/icons'
import { ACCENTS } from '../utils/accents'
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motion'

// Hobby photos (2 per hobby), keyed by title
import art1 from '../assets/art.jpg'
import art2 from '../assets/art3.jpg'
import trek1 from '../assets/trecking.jpg'
import trek2 from '../assets/trecking_2.jpg'

// Art → rose, Trekking → emerald
const HOBBY_ACCENTS = [ACCENTS[4], ACCENTS[2]]

const GALLERIES = {
  'Art & Crafts': [
    { src: art1, caption: 'Peacock — watercolor' },
    { src: art2, caption: 'Rider — ink & marker' },
  ],
  'Trekking & Camping': [
    { src: trek1, caption: 'Madmaheshwar trail, Garhwal' },
    { src: trek2, caption: 'Waterfall en route to Madmaheshwar' },
  ],
}

/**
 * Hobbies — cinematic image cards. Each hobby auto-crossfades between
 * its two photos with a Ken Burns zoom, overlays the title/description
 * on a gradient, and lets you switch shots via thumbnails.
 */
export default function Hobbies() {
  return (
    <section id="hobbies" className="section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="Hobbies"
          title="Beyond the workplace"
          subtitle="Interests that keep me balanced, creative, and energized."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-2"
        >
          {HOBBIES.map((hobby, i) => (
            <HobbyCard
              key={hobby.title}
              hobby={hobby}
              images={GALLERIES[hobby.title]}
              index={i}
              accent={HOBBY_ACCENTS[i] ?? ACCENTS[i]}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function HobbyCard({ hobby, images, index, accent }) {
  const Icon = ICONS[hobby.icon]
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  // Auto-rotate between the two photos (offset per card so they don't sync)
  useEffect(() => {
    if (paused) return
    const id = setInterval(
      () => setActive((a) => (a + 1) % images.length),
      4200 + index * 800
    )
    return () => clearInterval(id)
  }, [paused, images.length, index])

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8 }}
      onHoverStart={() => setPaused(true)}
      onHoverEnd={() => setPaused(false)}
      className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/40 bg-white/70 shadow-soft-lg backdrop-blur-xl dark:border-white/10 dark:bg-navy-900/70"
    >
      {/* ---------- Photo area (kept fully visible) ---------- */}
      <div className="relative h-60 overflow-hidden sm:h-72">
        <AnimatePresence>
          {images.map(
            (img, i) =>
              i === active && (
                <motion.div
                  key={i}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                >
                  <motion.img
                    src={img.src}
                    alt={`${hobby.title} — ${img.caption}`}
                    loading="lazy"
                    initial={{ scale: 1.18 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 6, ease: 'easeOut' }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </motion.div>
              )
          )}
        </AnimatePresence>

        {/* Slight bottom fade so the caption/tag read cleanly */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950/85 to-transparent" />
        {/* Accent tint sweep on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${accent.tile} opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-30`} />

        {/* Icon badge + photo count */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15 text-white shadow-soft backdrop-blur-md ring-1 ring-white/30">
            <Icon size={20} />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md ring-1 ring-white/25">
            <Images size={13} /> {images.length} photos
          </span>
        </div>

        {/* Tag + active caption sit on the image's bottom fade */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
          <span className={`inline-block rounded-full bg-gradient-to-br ${accent.tile} px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-soft`}>
            {hobby.tag}
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="text-right text-[11px] font-medium uppercase tracking-wide text-lavender-100"
            >
              ✦ {images[active].caption}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* ---------- Content panel ---------- */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="flex items-center gap-2 font-display text-2xl font-bold">
          {hobby.title}
          <ArrowUpRight
            size={22}
            className="-translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            style={{ color: accent.from }}
          />
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
          {hobby.text}
        </p>

        {/* Thumbnail switchers */}
        <div className="mt-auto flex gap-3 pt-5">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Show ${img.caption}`}
              className={`relative h-12 w-12 overflow-hidden rounded-xl ring-2 transition-all duration-300 ${
                active === i
                  ? `scale-105 ${accent.ring}`
                  : 'opacity-60 ring-transparent hover:opacity-100'
              }`}
            >
              <img
                src={img.src}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
