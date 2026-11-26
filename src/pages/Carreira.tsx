import { Link } from 'react-router'
import { Cover } from '../components/Cover.tsx'
import { ArrowUpRightIcon } from '../components/Icons.tsx'
import { Container, PageHeader, Tag } from '../components/ui.tsx'
import { experiences } from '../data/portfolio.ts'

function Carreira() {
  return (
    <>
      <PageHeader
        index="02"
        eyebrow="Carreira"
        title="Experiência profissional"
        description="Onde trabalho, o que faço em cada lugar e os resultados de cada atuação."
      />

      <Container className="py-14 sm:py-16">
        <ol className="space-y-6">
          {experiences.map((job) => (
            <li key={job.slug}>
              <Link
                to={`/carreira/${job.slug}`}
                className="group grid gap-2 rounded-3xl border border-line bg-surface p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] md:grid-cols-[300px_1fr] md:gap-4"
              >
                <Cover
                  short={job.short}
                  hue={job.hue}
                  image={job.images[0]}
                  className="aspect-[16/10] md:aspect-auto md:min-h-56"
                />

                <div className="flex flex-col p-4 md:py-5 md:pr-5">
                  <div className="flex flex-wrap items-center gap-3">
                    {job.current && <Tag tone="accent">Atual</Tag>}
                    <span className="font-mono text-xs text-muted">{job.period}</span>
                  </div>

                  <h2 className="mt-3 flex items-start justify-between gap-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {job.role}
                    <ArrowUpRightIcon className="mt-1 size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink" />
                  </h2>
                  <p className="mt-1 font-medium text-muted">
                    {job.company} · {job.location}
                  </p>
                  <p className="mt-4 max-w-2xl text-pretty text-muted">{job.summary}</p>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {job.activities.map((activity) => (
                      <Tag key={activity.title}>{activity.title}</Tag>
                    ))}
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </>
  )
}

export default Carreira
