import { useEffect, useRef, useState } from 'react'
import SectionHeading from './SectionHeading'
import { advantages, faqs, practices, processSteps, results, team, testimonials } from '../data/content'

export default function MainSections() {
  return (
    <>
      <Practices />
      <WhyUs />
      <Team />
      <Results />
      <Testimonials />
      <Process />
      <Faq />
    </>
  )
}

function Practices() {
  return (
    <section id="practicas"><div className="container">
      <SectionHeading eyebrow="Especialización" title="Cuatro frentes, un solo criterio">No diluimos el enfoque en 12 áreas del derecho. Trabajamos donde el riesgo corporativo realmente se decide.</SectionHeading>
      <div className="practice-grid reveal">
        {practices.map(([title, description], index) => <article className="practice-card" key={title}><span className="practice-num">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p></article>)}
      </div>
    </div></section>
  )
}

function WhyUs() {
  return (
    <section className="bg-light"><div className="container why-wrap">
      <div className="why-lead reveal"><span className="eyebrow">La objeción real</span><h2>¿Por qué no una firma grande?</h2><p>Porque en una firma grande su caso lo abre un socio y lo cierra un asociado de tercer año. Aquí, el abogado que estructura su operación es el mismo que la firma y responde su llamada.</p><p>Somos deliberadamente boutique: un número limitado de mandatos activos por trimestre, para que cada operación tenga la atención que una fusión o un contrato de alto riesgo exige.</p></div>
      <div className="why-list reveal">{advantages.map(([title, description], index) => <div className={`why-item${index === 0 ? ' active' : ''}`} key={title}><div><h4>{title}</h4><p>{description}</p></div></div>)}</div>
    </div></section>
  )
}

function Team() {
  return (
    <section id="equipo"><div className="container">
      <SectionHeading eyebrow="Equipo" title="Socios que firman lo que estructuran">Formación en derecho corporativo internacional, con trayectoria en operaciones de mediana y alta complejidad.</SectionHeading>
      <div className="team-grid reveal">{team.map(([initials, name, role, description]) => <article className="team-card" key={name}><span className="team-mark">{initials}</span><h3>{name}</h3><div className="role">{role}</div><p>{description}</p></article>)}</div>
    </div></section>
  )
}

function Results() {
  return (
    <section className="bg-navy" id="resultados"><div className="container">
      <SectionHeading eyebrow="Resultados" title="Casos que hablan por criterio, no por volumen">Identidades protegidas por acuerdo de confidencialidad. Las cifras son reales.</SectionHeading>
      <div className="results-grid reveal">{results.map(([tag, title, description, stat, statLabel]) => <article className="result-card" key={title}><span className="result-tag">{tag}</span><h3>{title}</h3><p>{description}</p><div className="result-stat">{stat}</div><div className="result-stat-label">{statLabel}</div></article>)}</div>
    </div></section>
  )
}

function Testimonials() {
  return (
    <section><div className="container">
      <SectionHeading eyebrow="Voz del cliente" title="Lo que dicen quienes toman la decisión" />
      <div className="testi-grid reveal">{testimonials.map(([quote, author, role]) => <figure className="testi-card" key={author}><div className="testi-mark">“</div><blockquote className="testi-quote">{quote}</blockquote><figcaption><div className="testi-author">{author}</div><div className="testi-role">{role}</div></figcaption></figure>)}</div>
    </div></section>
  )
}

function Process() {
  const timelineRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      if (!timelineRef.current) return
      const rect = timelineRef.current.getBoundingClientRect()
      setProgress(Math.min(Math.max((window.innerHeight * 0.6 - rect.top) / rect.height, 0), 1) * 100)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  return (
    <section className="bg-light" id="proceso"><div className="container">
      <SectionHeading eyebrow="Cómo trabajamos" title="Un proceso diseñado para decisiones, no para trámites" />
      <div className="timeline" ref={timelineRef}><div className="timeline-track"><div className="timeline-track-fill" style={{ height: `${progress}%` }} /></div>
        {processSteps.map(([title, description], index) => <div className="timeline-item reveal" key={title}><div className="timeline-dot">{index + 1}</div><div className="timeline-body"><h3>{title}</h3><p>{description}</p></div></div>)}
      </div>
    </div></section>
  )
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(null)
  return (
    <section id="faq"><div className="container">
      <SectionHeading eyebrow="Preguntas frecuentes" title="Antes de agendar" />
      <div className="faq-list reveal">{faqs.map(([question, answer], index) => {
        const isOpen = openIndex === index
        return <div className={`faq-item${isOpen ? ' open' : ''}`} key={question}><button className="faq-q" onClick={() => setOpenIndex(isOpen ? null : index)} aria-expanded={isOpen}>{question}<span className="plus">+</span></button><div className="faq-a"><p>{answer}</p></div></div>
      })}</div>
    </div></section>
  )
}
