import { motion } from 'framer-motion'
import {
  Download,
  Mail,
  Users,
  Briefcase,
  HeartHandshake,
  Sparkles,
} from 'lucide-react'
import { PROFILE } from '../data/content'
import { ACCENTS } from '../utils/accents'
import { fadeUp, staggerContainer } from '../utils/motion'
import profilePic from '../assets/profile_pic.jpg'

/**
 * Hero — full-viewport intro. Left: heading, subtitle, description, CTAs.
 * Right: stylized HR avatar with floating glassmorphism info cards.
 */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        {/* ---------------- Left: copy ---------------- */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            👋 Welcome to my portfolio
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl"
          >
            <span className="text-rainbow">{PROFILE.name}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg font-medium text-navy-600 dark:text-navy-200 md:text-xl"
          >
            {PROFILE.title}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-navy-500 dark:text-navy-300 lg:mx-0"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a href={PROFILE.resumeUrl} download className="btn-gradient">
              <Download size={18} /> Download Resume
            </a>
            <a href="#contact" className="btn-outline">
              <Mail size={18} /> Contact Me
            </a>
          </motion.div>
        </motion.div>

        {/* ---------------- Right: portrait + floating cards ---------------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-[9/16] w-[15rem] sm:w-[17rem]"
        >
          {/* Soft glow behind the frame */}
          <div className="absolute -inset-4 rounded-[3rem] bg-gradient-brand opacity-20 blur-3xl" />

          {/* Full portrait — frame matches the photo's 9:16 ratio so nothing is cropped */}
          <div className="absolute inset-0 overflow-hidden rounded-[2.25rem] border-4 border-white/60 bg-gradient-soft shadow-soft-lg dark:border-white/10">
            <img
              src={profilePic}
              alt={`${PROFILE.name} — ${PROFILE.title}`}
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
            {/* Subtle bottom gradient for a premium finish */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-navy-900/30 to-transparent" />
          </div>

          {/* Floating HR cards — hug the frame's corners (over the
              background), close to the photo but clear of the face.
              Top two stay high, bottom two stay low. */}
          <FloatingCard
            className="-left-6 top-3 sm:-left-12"
            icon={<Users size={18} />}
            label="Recruitment"
            sublabel="Talent sourcing"
            accent={ACCENTS[0]}
            delay={0}
          />
          <FloatingCard
            className="-right-5 top-10 sm:-right-12"
            icon={<HeartHandshake size={18} />}
            label="Engagement"
            sublabel="Happy teams"
            accent={ACCENTS[4]}
            delay={0.6}
          />
          <FloatingCard
            className="bottom-14 -left-6 sm:-left-12"
            icon={<Briefcase size={18} />}
            label="Workforce"
            sublabel="Management"
            accent={ACCENTS[1]}
            delay={1.2}
          />
          <FloatingCard
            className="-bottom-3 -right-5 sm:-right-12"
            icon={<Sparkles size={18} />}
            label="People First"
            sublabel="Culture & care"
            accent={ACCENTS[2]}
            delay={1.8}
          />
        </motion.div>
      </div>
    </section>
  )
}

// Premium floating chip: gradient-bordered glass, glowing icon tile,
// two-line label, and a subtle live "ping" indicator. Gently bobs.
function FloatingCard({ icon, label, sublabel, accent, className = '', delay = 0 }) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
      whileHover={{ scale: 1.06, y: -6 }}
      className={`absolute ${className}`}
    >
      {/* Gradient hairline border */}
      <div className="rounded-2xl bg-gradient-to-br from-white/80 via-lavender-200/60 to-white/40 p-[1.5px] shadow-soft-lg dark:from-white/15 dark:via-lavender-500/30 dark:to-white/5">
        <div className="group relative flex items-center gap-3 overflow-hidden rounded-2xl bg-white/80 px-4 py-2.5 backdrop-blur-xl dark:bg-navy-900/70">
          {/* Sheen sweep on hover */}
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full dark:via-white/10" />

          {/* Glowing icon tile */}
          <span className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${accent.tile} text-white shadow-soft`}>
            <span className="absolute -inset-1 rounded-xl opacity-40 blur-md" style={{ backgroundColor: accent.from }} />
            <span className="relative">{icon}</span>
          </span>

          {/* Labels */}
          <div className="relative pr-1 text-left leading-tight">
            <p className="text-sm font-bold text-navy-800 dark:text-navy-50">
              {label}
            </p>
            {sublabel && (
              <p className="text-[11px] font-medium text-lavender-600 dark:text-lavender-300">
                {sublabel}
              </p>
            )}
          </div>

          {/* Live ping dot */}
          <span className="relative ml-auto flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ backgroundColor: accent.from }} />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: accent.to }} />
          </span>
        </div>
      </div>
    </motion.div>
  )
}
