import { projects } from '../data/portfolio'
import { Link } from '../router'
import { ArrowRightIcon } from './icons'
import ProjectCard from './ProjectCard'

export default function ProjectGrid() {
  const homeProjects = projects.slice(0, 5)

  return (
    <section
      id="proyek"
      aria-labelledby="proyek-title"
      className="scroll-mt-20 px-4 py-[60px] sm:px-8 md:px-12 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="flex items-baseline justify-between gap-4">
          <h2 id="proyek-title" className="font-display text-3xl font-medium tracking-tight text-secondary sm:text-4xl">
            Selected work
          </h2>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-body text-label-md text-primary transition-opacity hover:opacity-70 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            see all selected work
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {homeProjects.map((project) => (
            <div data-reveal key={project.slug} className={project.wideCard ? 'min-w-0 sm:col-span-2' : 'min-w-0'}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
