import { profile } from '../data/portfolio'
import { Link } from '../router'
import { ArrowUpRightIcon, BehanceIcon, DribbbleIcon, LinkedinIcon, MailIcon } from './icons'

const sections = [
  { label: 'Profile', href: '/profile' },
  { label: 'Work', href: '/#proyek' },
  { label: 'Certifications', href: '/#sertifikasi' },
  { label: 'Documentation', href: '/#dokumentasi' },
  { label: 'Contact', href: '/#kontak' },
]

const socialLinkClass =
  'inline-flex size-11 items-center justify-center rounded-pill border border-canvas text-canvas transition-colors hover:bg-canvas hover:text-secondary focus-visible:bg-canvas focus-visible:text-secondary active:bg-canvas active:text-secondary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary'

const sectionLinkClass =
  'group flex items-center justify-between gap-4 border-t border-canvas/15 py-4 font-display text-xl font-medium tracking-tight text-canvas transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary sm:text-2xl'

const utilityLinkClass =
  'font-mono text-label-md text-canvas/50 transition-colors hover:text-canvas focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary'

export default function SiteFooter() {
  const { contact } = profile

  return (
    <footer id="kontak" className="scroll-mt-20 border-t border-canvas/10 bg-secondary text-canvas">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20 md:px-12 lg:px-16">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          <div className="min-w-0">
            <p className="font-display text-5xl font-medium leading-none tracking-tight sm:text-6xl lg:text-display-lg">
              Let&apos;s Work?
            </p>
            <p className="mt-5 font-mono text-label-md leading-relaxed text-canvas/60">
              Aulia Fatika Rahmadani — UI/UX Designer — Indonesia
            </p>

            <ul className="mt-8 flex flex-wrap items-center gap-2">
              <li>
                <a href={`mailto:${contact.email}`} aria-label="Email Aulia Fatika" title="Email" className={socialLinkClass}>
                  <MailIcon className="size-5" />
                </a>
              </li>
              <li>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className={socialLinkClass}
                >
                  <LinkedinIcon className="size-5" />
                </a>
              </li>
              <li>
                <a
                  href={contact.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance profile"
                  title="Behance"
                  className={socialLinkClass}
                >
                  <BehanceIcon className="size-5" />
                </a>
              </li>
              <li>
                <a
                  href={contact.dribbble}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dribbble profile"
                  title="Dribbble"
                  className={socialLinkClass}
                >
                  <DribbbleIcon className="size-5" />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer navigation" className="min-w-0 border-b border-canvas/15">
            {sections.map((section) => (
              <Link key={section.href} href={section.href} className={sectionLinkClass}>
                <span>{section.label}</span>
                <ArrowUpRightIcon className="size-5 text-canvas/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-canvas/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
              })
            }
            className={`inline-flex items-center gap-2 ${utilityLinkClass}`}
          >
            Back to top
            <ArrowUpRightIcon className="size-4 -rotate-45" />
          </button>
          <p className="font-mono text-label-md text-canvas/50">© 2026 Aulia Fatika Rahmadani</p>
        </div>
      </div>
    </footer>
  )
}
