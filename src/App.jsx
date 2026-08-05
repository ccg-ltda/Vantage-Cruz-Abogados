import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import MainSections from './components/MainSections'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ConsultationModal from './components/ConsultationModal'
import WhatsAppButton from './components/WhatsAppButton'
import { useReveal } from './hooks/useReveal'

export default function App() {
  const [isModalOpen, setModalOpen] = useState(false)
  useReveal()

  return (
    <>
      <Header onConsultation={() => setModalOpen(true)} />
      <main>
        <Hero onConsultation={() => setModalOpen(true)} />
        <MainSections />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <div className="sticky-cta-mobile">
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          Agendar consulta confidencial
        </button>
      </div>
      <ConsultationModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
