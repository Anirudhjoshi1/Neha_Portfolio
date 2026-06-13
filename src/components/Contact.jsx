import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Linkedin,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { PROFILE, FORMSPREE_ENDPOINT } from '../data/content'
import { ACCENTS } from '../utils/accents'
import { fadeUp, viewportOnce } from '../utils/motion'

/**
 * Contact — split layout: a working contact form (left) and contact
 * details (right). Submissions POST to Formspree when configured;
 * otherwise they gracefully fall back to the visitor's mail client.
 */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // No backend configured → open the mail client with the message prefilled.
    if (!FORMSPREE_ENDPOINT) {
      mailtoFallback()
      setStatus('sent')
      setTimeout(() => setStatus('idle'), 4000)
      return
    }

    try {
      setStatus('sending')
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          subtitle="Open to internships, entry-level HR roles, and conversations about people & culture."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* ---------------- Form ---------------- */}
          <motion.form
            onSubmit={handleSubmit}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="glass rounded-3xl p-7 sm:p-9 lg:col-span-3"
          >
            <div className="space-y-5">
              <Field
                label="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
              <Field
                label="Message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="How can I help?"
                textarea
              />
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-gradient w-full disabled:opacity-70 sm:w-auto"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Sending…
                  </>
                ) : status === 'sent' ? (
                  <>
                    <CheckCircle2 size={18} /> {FORMSPREE_ENDPOINT ? 'Message sent!' : 'Opening mail…'}
                  </>
                ) : (
                  <>
                    <Send size={18} /> Send Message
                  </>
                )}
              </button>

              {/* Status messages */}
              {status === 'sent' && FORMSPREE_ENDPOINT && (
                <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={15} /> Thanks! I'll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center gap-1.5 text-sm font-medium text-rose-600 dark:text-rose-400">
                  <AlertCircle size={15} /> Something went wrong.{' '}
                  <button
                    type="button"
                    onClick={mailtoFallback}
                    className="underline underline-offset-2"
                  >
                    Email directly
                  </button>
                </p>
              )}
            </div>
          </motion.form>

          {/* ---------------- Details ---------------- */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            <InfoCard
              icon={<Phone size={20} />}
              label="Phone"
              value={PROFILE.phone}
              href={`tel:${PROFILE.phone}`}
              accent={ACCENTS[1]}
            />
            <InfoCard
              icon={<Mail size={20} />}
              label="Email"
              value={PROFILE.email}
              href={`mailto:${PROFILE.email}`}
              accent={ACCENTS[4]}
            />
            <InfoCard
              icon={<MapPin size={20} />}
              label="Location"
              value={PROFILE.location}
              accent={ACCENTS[2]}
            />

            {/* Social links — LinkedIn is key for an HR career */}
            <div className="glass mt-auto rounded-3xl p-6">
              <p className="text-sm font-medium text-navy-500 dark:text-navy-300">
                Connect with me
              </p>
              <div className="mt-3 flex gap-3">
                <Social
                  href={PROFILE.social.linkedin}
                  icon={<Linkedin size={18} />}
                  label="LinkedIn"
                />
                <Social
                  href={`mailto:${PROFILE.email}`}
                  icon={<Mail size={18} />}
                  label="Email"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Labeled input / textarea
function Field({ label, name, value, onChange, placeholder, type = 'text', textarea }) {
  const base =
    'mt-1.5 w-full rounded-2xl border border-navy-200 bg-white/70 px-4 py-3 text-sm text-navy-800 placeholder:text-navy-400 outline-none transition focus:border-lavender-400 focus:ring-2 focus:ring-lavender-200 dark:border-navy-700 dark:bg-navy-900/50 dark:text-navy-100 dark:placeholder:text-navy-500'
  return (
    <label className="block">
      <span className="text-sm font-medium text-navy-700 dark:text-navy-100">
        {label}
      </span>
      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          rows={5}
          className={`${base} resize-none`}
        />
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className={base}
        />
      )}
    </label>
  )
}

// Contact info row
function InfoCard({ icon, label, value, href, accent }) {
  const inner = (
    <div className="glass flex items-center gap-4 rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1">
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${accent.tile} text-white shadow-soft`}>
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-navy-400 dark:text-navy-400">
          {label}
        </p>
        <p className="truncate font-medium text-navy-700 dark:text-navy-100">
          {value}
        </p>
      </div>
    </div>
  )
  return href ? (
    <a href={href} className="block">
      {inner}
    </a>
  ) : (
    inner
  )
}

// Social icon button. External links open in a new tab; '#' placeholders
// stay inert until real URLs are added in PROFILE.social.
function Social({ href, icon, label }) {
  const isExternal = href && href.startsWith('http')
  return (
    <a
      href={href || '#'}
      aria-label={label}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="grid h-11 w-11 place-items-center rounded-xl border border-navy-200 text-navy-600 transition-all duration-300 hover:scale-110 hover:border-transparent hover:bg-gradient-brand hover:text-white dark:border-navy-700 dark:text-navy-200"
    >
      {icon}
    </a>
  )
}
