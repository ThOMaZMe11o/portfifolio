import { Container, PageHeader, SectionTitle } from '../components/ui.tsx'
import { hardSkills, softSkills } from '../data/portfolio.ts'

function Habilidades() {
  return (
    <>
      <PageHeader
        index="04"
        eyebrow="Habilidades"
        title="Competências técnicas e comportamentais"
        description="Ferramentas que uso para construir soluções e as atitudes que levo para o trabalho em equipe."
      />

      <Container className="py-14 sm:py-16">
        <SectionTitle title="Técnicas (Hard Skills)" />
        <div className="grid gap-4 md:grid-cols-2">
          {hardSkills.map((group, index) => (
            <section key={group.category} className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-semibold tracking-tight">{group.category}</h3>
                <span className="font-mono text-xs text-accent-ink">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-xl border border-line bg-paper px-3.5 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>

      <section className="bg-ink py-16 text-paper sm:py-20">
        <Container>
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Comportamentais (Soft Skills)
          </h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
            {softSkills.map((skill, index) => (
              <li key={skill.name} className="bg-ink p-7">
                <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-8 font-display text-xl font-semibold tracking-tight">{skill.name}</h3>
                <p className="mt-2 text-sm text-pretty text-paper/65">{skill.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}

export default Habilidades
