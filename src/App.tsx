import { useEffect, useRef, useState } from 'react'
import { BottomNav } from './components/BottomNav'
import { Container } from './components/Container'
import { DemoStates, PreviewState, type Preview } from './components/DemoStates'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Modal, type ModalContent } from './components/Modal'
import { REPRISES_DEPART, type Sale } from './data/demo'
import { initialSales } from './lib/format'
import { pages, titles, type Page } from './pages'
import { Accueil } from './screens/Accueil'
import { Boutiques } from './screens/Boutiques'
import { Commander } from './screens/Commander'
import { Garantie } from './screens/Garantie'
import { Reparable } from './screens/Reparable'
import { Reprise } from './screens/Reprise'
import { Revendeur } from './screens/Revendeur'

function readPage(): Page {
  const hash = window.location.hash.slice(1) as Page
  return pages.includes(hash) ? hash : 'accueil'
}

export default function App() {
  const [page, setPage] = useState<Page>(readPage)
  const [sales, setSales] = useState<Sale[]>(initialSales)
  const [collected, setCollected] = useState(REPRISES_DEPART)
  const [history, setHistory] = useState<string[]>([])
  const [preview, setPreview] = useState<Preview>('normal')
  const [modal, setModal] = useState<ModalContent | null>(null)
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    const onHashChange = () => {
      setPage(readPage())
      setPreview('normal')
      window.scrollTo({ top: 0 })
      requestAnimationFrame(() => main.current?.focus())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title = page === 'accueil' ? 'Renaissance — Au coeur de la lumière' : `${titles[page]} — Renaissance`
  }, [page])

  const go = (target: Page) => {
    if (target === page) {
      setPreview('normal')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.location.hash = target
    }
  }

  const resetDemo = () => {
    setSales(initialSales())
    setCollected(REPRISES_DEPART)
    setHistory([])
    setModal(null)
  }

  const askReset = () =>
    setModal({
      title: 'Réinitialiser la démonstration ?',
      body: 'Les ventes, échanges et reprises de cette session seront effacés.',
      onConfirm: resetDemo,
      confirmLabel: 'Réinitialiser les données',
    })

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header page={page} go={go} />
      <main ref={main} tabIndex={-1} className="min-h-main outline-none">
        {preview !== 'normal' ? (
          <Container className="py-12">
            <PreviewState preview={preview} screen={titles[page]} back={() => setPreview('normal')} />
          </Container>
        ) : page === 'accueil' ? (
          <Accueil go={go} collected={collected} />
        ) : (
          <Container className="pb-16 pt-12 md:pt-16">
            {page === 'garantie' && <Garantie sales={sales} go={go} />}
            {page === 'reprise' && <Reprise go={go} collected={collected} />}
            {page === 'reparable' && <Reparable go={go} openImage={(title, image) => setModal({ title, image })} />}
            {page === 'boutiques' && <Boutiques onCall={(body) => setModal({ title: 'Appel de démonstration', body })} />}
            {page === 'commander' && <Commander />}
            {page === 'revendeur' && (
              <Revendeur
                sales={sales}
                setSales={setSales}
                collected={collected}
                addCollected={(n) => setCollected((v) => v + n)}
                history={history}
                addHistory={(s) => setHistory((h) => [s, ...h])}
                reset={askReset}
              />
            )}
          </Container>
        )}
        <Container className="pb-12">
          <DemoStates preview={preview} setPreview={setPreview} />
        </Container>
      </main>
      <Footer />
      <BottomNav page={page} />
      <Modal modal={modal} close={() => setModal(null)} />
    </div>
  )
}
