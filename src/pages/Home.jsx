import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Education from '../components/Education'
import Hobbies from '../components/Hobbies'
import Languages from '../components/Languages'
import Contact from '../components/Contact'

/**
 * Home — single-page layout composing every portfolio section in order.
 * Sections are anchored by id so the navbar links scroll smoothly to them.
 */
export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <About />
      <Skills />
      <Education />
      <Hobbies />
      <Languages />
      <Contact />
    </main>
  )
}
