import { Link } from 'react-router'
import { ArrowLeftIcon } from '../components/Icons.tsx'
import { Container } from '../components/ui.tsx'

function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="font-mono text-sm text-accent-ink">Erro 404</p>
      <h1 className="mt-4 font-display text-5xl font-bold tracking-tighter sm:text-7xl">Página não encontrada</h1>
      <p className="mt-4 max-w-md text-lg text-muted">O endereço que você acessou não existe ou foi movido.</p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition hover:bg-accent hover:text-[#17161b]"
      >
        <ArrowLeftIcon />
        Voltar para o início
      </Link>
    </Container>
  )
}

export default NotFound
