import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * CustomCursor — a multi-color rotating ring that trails the pointer
 * (spring-smoothed) plus a small dot that tracks it exactly. The ring
 * grows over interactive elements and pulses on click. Only enabled on
 * devices with a fine pointer (desktops); hidden on touch.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [clicked, setClicked] = useState(false)

  // Raw pointer position (used by the dot)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  // Lagging position for the ring
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 })

  useEffect(() => {
    // Skip on touch / coarse-pointer devices, or if the user prefers reduced motion
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    const interactiveSelector =
      'a, button, input, textarea, select, label, [role="button"], [data-cursor]'

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e) => {
      if (e.target.closest?.(interactiveSelector)) setHovering(true)
    }
    const out = (e) => {
      if (e.target.closest?.(interactiveSelector)) setHovering(false)
    }
    const down = () => setClicked(true)
    const up = () => setClicked(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    window.addEventListener('mouseout', out)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mouseout', out)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <>
      {/* Calm single-accent ring.
          Outer = position (x/y); middle = static centering (-50%);
          inner = animated scale. Keeping these on separate elements
          prevents the scale transform from cancelling the centering. */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100]"
        style={{ x: ringX, y: ringY }}
        aria-hidden
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            className="h-9 w-9 rounded-full border-2 border-lavender-500/70 dark:border-lavender-300/70"
            animate={{
              scale: clicked ? 0.85 : hovering ? 1.9 : 1,
              backgroundColor: hovering
                ? 'rgba(156,128,230,0.12)'
                : 'rgba(156,128,230,0)',
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          />
        </div>
      </motion.div>

      {/* Black dot — shares the ring's position and centering */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100]"
        style={{ x: ringX, y: ringY }}
        aria-hidden
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            className="h-2 w-2 rounded-full bg-navy-900 dark:bg-white"
            animate={{ scale: hovering ? 0.7 : clicked ? 0.6 : 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          />
        </div>
      </motion.div>
    </>
  )
}
