import { useParams } from 'react-router'
import { Cover } from '../components/Cover.tsx'
import { BackLink, Detail, Gallery, List, MetaItem, NextLink } from '../components/detail.tsx'
import { ArrowUpRightIcon } from '../components/Icons.tsx'
import { Container, Eyebrow, Tag } from '../components/ui.tsx'
import { experiences } from '../data/portfolio.ts'
import NotFound from './NotFound.tsx'

function CarreiraDetalhe() {
  const { slug } = useParams()
  const index = experiences.findIndex((job) => job.slug === slug)

  if (index === -1) return <NotFound />

  const job = experiences[index]
  const next = experiences[(index + 1) % experiences.length]

  return (
    <article>
      <Container className="pt-10 sm:pt-14">
        <BackLink to="/carreira">Toda a carreira</BackLink>

        <header className="mt-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Eyebrow index={job.period}>
              {job.company} · {job.location}
            </Eyebrow>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              {job.role}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{job.summary}</p>
          </div>
          {job.links && job.links.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {job.links.map((link) => (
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
          )}
        </header>

        <Cover
          short={job.short}
          hue={job.hue}
          label={job.company}
          image={job.images[0]}
          className="mt-12 aspect-[16/9] sm:aspect-[21/9]"
        />
      </Container>

      <Container className="mt-14 grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
        <div className="space-y-12">
          <Detail title="O que fiz">
            <ol className="grid gap-4">
              {job.activities.map((activity, activityIndex) => (
                <li
                  key={activity.title}
                  className={`rounded-3xl border p-6 sm:p-7 ${
                    activityIndex === 0 ? 'border-accent/30 bg-accent-soft' : 'border-line bg-surface'
                  }`}
                >
                  <span className="font-mono text-xs text-accent-ink">
                    {String(activityIndex + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">{activity.title}</h3>
                  <p className="mt-2 text-pretty text-muted">{activity.description}</p>
                </li>
              ))}
            </ol>
          </Detail>

          {job.results.length > 0 && (
            <Detail title="Resultados">
              <List items={job.results} marker="✓" />
            </Detail>
          )}

          {job.images.length > 1 && (
            <Detail title="Imagens">
              <Gallery images={job.images.slice(1)} />
            </Detail>
          )}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <dl className="space-y-6 rounded-3xl border border-line bg-surface p-6">
            {job.technologies.length > 0 && (
              <div>
                <dt className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Tecnologias</dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {job.technologies.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </dd>
              </div>
            )}
            <MetaItem label="Empresa" first={job.technologies.length === 0}>
              {job.company}
            </MetaItem>
            <MetaItem label="Período">
              <span className="flex flex-wrap items-center gap-2">
                {job.period}
                {job.current && <Tag tone="accent">Atual</Tag>}
              </span>
            </MetaItem>
            <MetaItem label="Local">{job.location}</MetaItem>
          </dl>
        </aside>
      </Container>

      {next.slug !== job.slug && (
        <NextLink to={`/carreira/${next.slug}`} label="Próxima experiência" title={`${next.role} · ${next.company}`} />
      )}
    </article>
  )
}

export default CarreiraDetalhe
