import { ProjectCard } from '../components/ProjectCard.tsx'
import { Container, PageHeader } from '../components/ui.tsx'
import { projects } from '../data/portfolio.ts'

function Projetos() {
  const sorted = [...projects].sort((a, b) => (b.year ?? 0) - (a.year ?? 0))

  return (
    <>
      <PageHeader
        index="03"
        eyebrow="Projetos"
        title="Problemas reais, soluções construídas"
        description="Principais projetos desenvolvidos no curso e em competições — do problema identificado aos resultados obtidos."
      />
      <Container className="py-14 sm:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {sorted.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </>
  )
}

export default Projetos
