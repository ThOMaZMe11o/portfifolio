import { useParams } from 'react-router'
import {
  BackLink,
  Deliveries,
  Detail,
  Gallery,
  Highlight,
  List,
  MetaItem,
  NextLink,
  SkillCards,
  Timeline,
} from '../components/detail.tsx'
import { ArrowUpRightIcon, GithubIcon } from '../components/Icons.tsx'
import { ProjectCover } from '../components/ProjectCard.tsx'
import { Container, Eyebrow, Tag } from '../components/ui.tsx'
import { projects } from '../data/portfolio.ts'
import NotFound from './NotFound.tsx'

function ProjetoDetalhe() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)

  if (index === -1) return <NotFound />

  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  return (
    <article>
      <Container className="pt-10 sm:pt-14">
        <BackLink to="/projetos">Todos os projetos</BackLink>

        <header className="mt-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Eyebrow index={project.year ? String(project.year) : undefined}>{project.context}</Eyebrow>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              {project.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{project.description}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {project.repository && (
              <a
                href={project.repository}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition hover:bg-accent hover:text-[#17161b]"
              >
                <GithubIcon className="size-4" />
                Repositório
              </a>
            )}
            {project.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold transition hover:border-ink"
              >
                {link.label}
                <ArrowUpRightIcon />
              </a>
            ))}
          </div>
        </header>

        <ProjectCover project={project} className="mt-12 aspect-[16/9] sm:aspect-[21/9]" />
      </Container>

      <Container className="mt-14 grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
        <div className="space-y-12">
          <div className="grid gap-4 sm:grid-cols-2">
            <Highlight label="Problema identificado">{project.problem}</Highlight>
            <Highlight label="Solução desenvolvida" accent>
              {project.solution}
            </Highlight>
          </div>

          <Detail title="Metodologia aplicada">
            <p className="text-pretty text-muted">{project.methodology}</p>
          </Detail>

          <Detail title={project.deliveries ? 'Minha participação' : 'Minha contribuição'}>
            {project.role && <p className="mb-8 text-pretty text-muted">{project.role}</p>}
            {project.deliveries ? (
              <Deliveries items={project.deliveries} />
            ) : (
              <List items={project.contributions} marker="→" />
            )}
          </Detail>

          {project.evolution && (
            <Detail title="Minha evolução">
              <Timeline steps={project.evolution} />
            </Detail>
          )}

          {project.hardSkills && (
            <Detail title="Hard skills na prática">
              <SkillCards skills={project.hardSkills} />
            </Detail>
          )}

          {project.softSkills && (
            <Detail title="Soft skills na prática">
              <SkillCards skills={project.softSkills} />
            </Detail>
          )}

          {project.collaboration && (
            <Detail title="Colaboração com a equipe">
              <List items={project.collaboration} marker="→" />
            </Detail>
          )}

          <Detail title="Desafios técnicos">
            <List items={project.challenges} />
          </Detail>

          <Detail title="Resultados obtidos">
            <List items={project.results} marker="✓" />
          </Detail>

          {project.images.length > 1 && (
            <Detail title="Demonstração">
              <Gallery images={project.images.slice(1)} />
            </Detail>
          )}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <dl className="space-y-6 rounded-3xl border border-line bg-surface p-6">
            <div>
              <dt className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Tecnologias utilizadas</dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </dd>
            </div>
            <MetaItem label="Contexto">{project.context}</MetaItem>
            {project.year && <MetaItem label="Ano">{project.year}</MetaItem>}
          </dl>
        </aside>
      </Container>

      {next.slug !== project.slug && (
        <NextLink to={`/projetos/${next.slug}`} label="Próximo projeto" title={next.name} />
      )}
    </article>
  )
}

export default ProjetoDetalhe
