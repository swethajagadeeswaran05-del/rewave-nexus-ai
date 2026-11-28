import './App.css'

const capabilities = [
  {
    number: '01',
    title: 'Understand the material',
    description: 'Plan for fabric recognition and care-label text extraction to inform the next step.',
    label: 'Vision + OCR',
  },
  {
    number: '02',
    title: 'Find a second life',
    description: 'Shape practical reuse ideas around available textile, skills, and making constraints.',
    label: 'Recommendations',
  },
  {
    number: '03',
    title: 'Keep its story',
    description: 'Connect finished pieces to the people and materials behind their journey.',
    label: 'Traceability',
  },
]

function App() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="ReWave Nexus AI home">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>rewave<span className="brand-light"> nexus</span></span>
        </a>
        <span className="status-pill"><span /> Early development</span>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">CIRCULAR TEXTILES · COMMUNITY-LED FUTURES</p>
          <h1 id="hero-title">A new life for fabric.<br /><span>A wider future for makers.</span></h1>
          <p className="hero-description">
            ReWave Nexus AI brings thoughtful technology and artisan creativity together
            to turn textile waste into opportunity.
          </p>
          <a className="text-link" href="#approach">Explore the approach <span aria-hidden="true">↘</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="fabric-shape shape-one" />
          <div className="fabric-shape shape-two" />
          <div className="fabric-shape shape-three" />
          <div className="art-note"><span>MAKE</span><span>·</span><span>REMAKE</span><span>·</span><span>REWAVE</span></div>
        </div>
        <div className="hero-index"><span>01</span><span className="index-line" /><span>THE CIRCULAR LOOP</span></div>
      </section>

      <section className="approach" id="approach" aria-labelledby="approach-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FROM LEFTOVERS TO POSSIBILITY</p>
            <h2 id="approach-title">Designed around the journey.</h2>
          </div>
          <p className="section-intro">
            A modular platform vision: useful signals in, more considered making decisions out.
          </p>
        </div>
        <div className="capability-grid">
          {capabilities.map((capability) => (
            <article className="capability-card" key={capability.number}>
              <span className="card-number">{capability.number}</span>
              <span className="card-label">{capability.label}</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>ReWave Nexus AI</span>
        <span>Built for circularity, designed for people.</span>
        <span>Project scaffold · 2026</span>
      </footer>
    </main>
  )
}

export default App
