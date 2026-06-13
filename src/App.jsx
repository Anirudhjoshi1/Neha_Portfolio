import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AnimatedBackground from './components/AnimatedBackground'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import CustomCursor from './components/CustomCursor'

/**
 * App — top-level shell. Wires together the global UI chrome
 * (background, scroll progress, navbar, footer, back-to-top) around
 * the single-page Home content, with a subtle page-load transition.
 */
export default function App() {
  return (
    <div className="relative min-h-screen">
      {/* Skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-gradient-brand focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white focus:shadow-soft-lg"
      >
        Skip to content
      </a>

      {/* Custom multi-color pointer (desktop only) */}
      <CustomCursor />

      {/* Decorative animated gradient + particles behind everything */}
      <AnimatedBackground />

      {/* Top scroll-progress indicator */}
      <ScrollProgress />

      <Navbar />

      {/* Page transition on initial mount */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Home />
        <Footer />
      </motion.div>

      <BackToTop />
    </div>
  )
}
