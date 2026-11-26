import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import Carreira from './pages/Carreira.tsx'
import CarreiraDetalhe from './pages/CarreiraDetalhe.tsx'
import Contato from './pages/Contato.tsx'
import Habilidades from './pages/Habilidades.tsx'
import Home from './pages/Home.tsx'
import NotFound from './pages/NotFound.tsx'
import ProjetoDetalhe from './pages/ProjetoDetalhe.tsx'
import Projetos from './pages/Projetos.tsx'

function App() {
  const { pathname } = useLocation()

  // Volta ao topo ao trocar de página
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo" key={pathname} className="page-enter flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/carreira" element={<Carreira />} />
          <Route path="/carreira/:slug" element={<CarreiraDetalhe />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/projetos/:slug" element={<ProjetoDetalhe />} />
          <Route path="/habilidades" element={<Habilidades />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
