import { motion, useReducedMotion } from 'framer-motion'

/**
 * AnimatedBackground — soft animated gradient blobs plus floating
 * particles. Purely decorative, sits behind page content. Particle
 * motion is disabled when the user prefers reduced motion.
 */
export default function AnimatedBackground() {
  const reduce = useReducedMotion()
  // Deterministic particle positions (no Math.random for SSR stability)
  const particles = [
    { left: '8%', top: '20%', size: 8, delay: 0 },
    { left: '22%', top: '70%', size: 5, delay: 1.2 },
    { left: '40%', top: '15%', size: 6, delay: 0.6 },
    { left: '58%', top: '60%', size: 10, delay: 2 },
    { left: '72%', top: '30%', size: 5, delay: 1.6 },
    { left: '85%', top: '75%', size: 7, delay: 0.3 },
    { left: '90%', top: '12%', size: 4, delay: 2.4 },
    { left: '15%', top: '45%', size: 6, delay: 1.9 },
  ]

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient blobs */}
      <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-lavender-300/40 blur-3xl animate-blob dark:bg-lavender-700/20" />
      <div className="absolute right-[-10rem] top-1/3 h-[26rem] w-[26rem] rounded-full bg-navy-300/40 blur-3xl animate-blob [animation-delay:4s] dark:bg-navy-700/30" />
      <div className="absolute bottom-[-10rem] left-1/3 h-[24rem] w-[24rem] rounded-full bg-lavender-200/50 blur-3xl animate-blob [animation-delay:8s] dark:bg-lavender-800/20" />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-lavender-400/50 dark:bg-lavender-300/30"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={reduce ? {} : { y: [0, -24, 0], opacity: [0.3, 0.9, 0.3] }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ))}
    </div>
  )
}
