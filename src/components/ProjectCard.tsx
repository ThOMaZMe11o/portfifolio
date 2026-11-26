import { Link } from 'react-router'
import type { Project } from '../data/portfolio.ts'
import { Cover } from './Cover.tsx'
import { ArrowUpRightIcon } from './Icons.tsx'
import { Tag } from './ui.tsx'

/** Capa do projeto: usa a primeira imagem ou gera uma arte a partir da cor do projeto. */
export function ProjectCover({ project, className = '' }: { project: Project; className?: string }) {
  return (
    <Cover
      short={project.short}
      hue={project.hue}
      label={project.year}
      image={project.images[0]}
      className={className}
    />
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/projetos/${project.slug}`}
      className="group flex flex-col rounded-3xl border border-line bg-surface p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]"
    >
      <ProjectCover project={project} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-4 pt-5">
        <p className="font-mono text-xs text-muted">{project.context}</p>
        <h3 className="mt-2 flex items-start justify-between gap-3 font-display text-xl font-semibold tracking-tight">
          {project.name}
          <ArrowUpRightIcon className="mt-1 size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink" />
        </h3>
        <p className="mt-2 text-sm text-pretty text-muted">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.technologies.slice(0, 4).map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
          {project.technologies.length > 4 && <Tag>+{project.technologies.length - 4}</Tag>}
        </div>
      </div>
    </Link>
  )
}
