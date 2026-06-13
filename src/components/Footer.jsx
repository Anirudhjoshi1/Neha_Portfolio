import { NAV_LINKS, PROFILE } from '../data/content'

/**
 * Footer — brand summary, quick links, and copyright.
 */
export default function Footer() {
  const year = 2026 // current year; update or compute server-side as needed

  return (
    <footer className="border-t border-navy-100 bg-white/50 backdrop-blur-xl dark:border-navy-800 dark:bg-navy-950/60">
      <div className="container-x py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand font-display text-lg font-bold text-white">
                {PROFILE.initials}
              </span>
              <span className="font-display text-lg font-semibold">
                {PROFILE.name}
              </span>
            </a>
            <p className="mt-3 text-sm text-navy-500 dark:text-navy-300">
              {PROFILE.title}
            </p>
          </div>

          {/* Quick links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-navy-600 transition-colors hover:text-lavender-700 dark:text-navy-300 dark:hover:text-lavender-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 border-t border-navy-100 pt-6 text-sm text-navy-500 dark:border-navy-800 dark:text-navy-400 sm:flex-row sm:justify-center">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
