import { Link } from 'react-router'
import { ArrowRightIcon } from '../components/Icons.tsx'
import { ProjectCard } from '../components/ProjectCard.tsx'
import { Container, Eyebrow, SectionTitle, Tag } from '../components/ui.tsx'
import { experiences, hardSkills, homeStats, profile, projects } from '../data/portfolio.ts'

const stats = [
  { value: homeStats.projects, label: 'Projetos' },
  { value: experiences.length, label: 'Experiências' },
  { value: homeStats.certificates, label: 'Certificados' },
  { value: hardSkills.reduce((total, group) => total + group.items.length, 0), label: 'Tecnologias' },
]

const sections = [
  { to: '/carreira', index: '02', title: 'Carreira', text: 'Experiências profissionais e o que fiz em cada uma.' },
  { to: '/habilidades', index: '04', title: 'Habilidades', text: 'Competências técnicas e comportamentais.' },
  { to: '/contato', index: '05', title: 'Contato', text: 'LinkedIn, GitHub e e-mail.' },
]

function Home() {
  const featured = projects.filter((project) => project.featured)

  return (
    <>
      {/* Introdução */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
        <div
          className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-accent/25 blur-[120px]"
          aria-hidden
        />

        <Container className="relative pt-16 pb-20 sm:pt-28 sm:pb-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {profile.course} · {profile.institution}
          </p>

          <h1 className="mt-8 font-display text-[clamp(3rem,8.5vw,6rem)] leading-[0.92] font-bold tracking-tighter">
            {profile.name}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-6 font-display text-2xl font-medium tracking-tight text-muted sm:text-3xl">
            {profile.role}
          </p>

          <div className="mt-10 grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-16">
            <div>
              <Eyebrow>Sobre</Eyebrow>
              <p className="mt-3 max-w-xl text-lg text-pretty sm:text-xl">{profile.summary}</p>
              <p className="mt-5 max-w-xl border-l-2 border-accent pl-4 text-pretty text-muted">
                <span className="font-semibold text-ink">Objetivo: </span>
                {profile.objective}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/projetos"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition hover:bg-accent hover:text-[#17161b]"
                >
                  Ver projetos
                  <ArrowRightIcon className="size-4 transition group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/contato"
                  className="inline-flex items-center rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold transition hover:border-ink"
                >
                  Entrar em contato
                </Link>
              </div>
            </div>

            <dl className="grid content-start gap-6 border-t border-line pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-10">
              <div>
                <dt className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Formação atual</dt>
                <dd className="mt-1.5 font-medium">
                  {profile.course}
                  <span className="block text-sm font-normal text-muted">{profile.institution}</span>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Áreas de interesse</dt>
                <dd className="mt-2.5 flex flex-wrap gap-1.5">
                  {profile.interests.map((interest) => (
                    <Tag key={interest} tone="accent">
                      {interest}
                    </Tag>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Localização</dt>
                <dd className="mt-1.5 font-medium">{profile.location}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* Números */}
      <section className="border-b border-line">
        <Container>
          <dl className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-paper py-8 pr-6 pl-6 first:pl-0 md:py-10 md:[&:nth-child(3)]:pl-6 [&:nth-child(3)]:pl-0">
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="mt-1 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                  {String(stat.value).padStart(2, '0')}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Projetos em destaque */}
      <section className="py-20 sm:py-24">
        <Container>
          <Eyebrow index="03">Projetos</Eyebrow>
          <div className="mt-4">
            <SectionTitle
              title="Projetos em destaque"
              aside={
                <Link
                  to="/projetos"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink"
                >
                  Ver todos
                  <ArrowRightIcon className="size-4 transition group-hover:translate-x-0.5" />
                </Link>
              }
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* Navegação pelas seções */}
      <section>
        <Container>
          <SectionTitle title="Explore o portfólio" />
          <div className="grid overflow-hidden rounded-3xl border border-line bg-line gap-px md:grid-cols-3">
            {sections.map((section) => (
              <Link
                key={section.to}
                to={section.to}
                className="group flex flex-col bg-surface p-7 transition-colors hover:bg-paper sm:p-9"
              >
                <span className="font-mono text-xs text-accent-ink">{section.index}</span>
                <span className="mt-6 flex items-center justify-between gap-4 font-display text-2xl font-semibold tracking-tight">
                  {section.title}
                  <ArrowRightIcon className="size-5 text-muted transition group-hover:translate-x-1 group-hover:text-ink" />
                </span>
                <span className="mt-2 text-sm text-muted">{section.text}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

export default Home
