import { useState } from 'react'
import { projects } from '../data/portfolio'
import { Link } from '../router'
import { ArrowLeftIcon, ArrowUpRightIcon } from './icons'
import Media from './Media'

const categories = ['All', 'Web', 'Mobile', 'Dashboard'] as const
type Category = (typeof categories)[number]

export default function ProjectsPage() {
  const [active, setActive] = useState<Category>('All')
  const visible =
    active === 'All' ? projects : projects.filter((project) => project.categories.includes(active))

  return (
    <main id="main" className="min-w-0 px-4 pt-8 pb-24 sm:px-8 md:px-12 md:pt-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Link
          data-enter
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-pill px-3 font-mono text-label-md text-ink-muted transition-colors hover:bg-surface/10 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <ArrowLeftIcon />
          Back to home
        </Link>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-end lg:gap-16">
          <div>
            <p data-enter className="font-mono text-label-md font-semibold tracking-[0.12em] text-primary">
              SELECTED WORK / INDEX
            </p>
            <h1
              data-enter
              className="mt-5 font-display text-5xl font-medium leading-none tracking-tight text-secondary sm:text-6xl lg:text-display-lg"
            >
              Projects
            </h1>
          </div>
          <p data-enter className="max-w-lg text-body-md text-ink-muted">
            A selection of case studies across web, mobile, and dashboard work — each shaped around real people,
            real constraints, and a clear purpose.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-6 border-b border-line/40">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={active === category}
                onClick={() => setActive(category)}
                className={`relative pb-4 font-mono text-label-md font-semibold tracking-[0.12em] transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                  active === category ? 'text-secondary' : 'text-ink-muted hover:text-primary'
                }`}
              >
                {category}
                {active === category && <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 bg-primary" />}
              </button>
            ))}
          </div>
          <p className="pb-4 font-mono text-label-md tabular-nums text-ink-muted">
            {String(visible.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} projects
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
          {visible.map((project) => (
            <Link
              key={project.slug}
              data-reveal
              href={`/work/${project.slug}`}
              className="group min-w-0 rounded-card focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-card bg-surface/10">
                <Media
                  asset={project.showcase}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  placeholderLabel={`TODO: showcase ${project.title}`}
                />
                <span className="absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-pill bg-canvas text-secondary transition-colors group-hover:bg-primary group-hover:text-canvas">
                  <ArrowUpRightIcon className="size-5" />
                </span>
              </div>
              <h2 className="mt-5 font-display text-xl font-medium text-secondary">{project.title}</h2>
              <p className="mt-2 text-body-md text-ink-muted">{project.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Project categories">
                {project.categories.map((category) => (
                  <li
                    key={category}
                    className="rounded-pill border border-line/40 px-3 py-1 font-mono text-label-md text-ink-muted"
                  >
                    {category}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
