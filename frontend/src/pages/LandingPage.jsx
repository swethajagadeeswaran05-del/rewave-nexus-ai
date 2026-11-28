import { ArrowDownRight, ArrowRight, ArrowUpRight, CirclePlay, Heart, Leaf, Menu, Recycle, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from '../components/Brand.jsx'

const pillars = [
  { icon: Recycle, title: 'Make waste useful', text: 'Give discarded textiles a thoughtful next chapter through practical, creative reuse.' },
  { icon: Heart, title: 'Put makers first', text: 'Support rural women artisans with tools that respect skills, time, and local knowledge.' },
  { icon: Sparkles, title: 'Use AI with care', text: 'Explore helpful textile tools with transparent limits and people making the final call.' },
]

export default function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-nav">
        <Brand />
        <nav aria-label="Main navigation">
          <a href="#mission">Our purpose</a>
          <a href="#how-it-works">How it works</a>
          <Link to="/marketplace">Marketplace</Link>
        </nav>
        <div className="landing-nav-actions">
          <Link className="landing-login" to="/login">Log in</Link>
          <Link className="button button-dark" to="/register">Join the movement <ArrowRight size={16} /></Link>
        </div>
        <details className="landing-mobile-menu">
          <summary aria-label="Open menu"><Menu size={22} /></summary>
          <div className="mobile-menu-panel">
            <a href="#mission">Our purpose</a><a href="#how-it-works">How it works</a>
            <Link to="/marketplace">Marketplace</Link><Link to="/login">Log in</Link>
            <Link to="/register">Create account</Link>
          </div>
        </details>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> CIRCULAR TEXTILES, HUMAN POSSIBILITY</p>
            <h1>Every thread has<br />a <em>next chapter.</em></h1>
            <p className="landing-lede">A new kind of textile platform—where discarded fabric finds its purpose, and rural women makers shape what comes next.</p>
            <div className="landing-cta-row">
              <Link className="button button-dark button-large" to="/register">Start your journey <ArrowRight size={17} /></Link>
              <a className="play-link" href="#how-it-works"><CirclePlay size={22} /> See how it works</a>
            </div>
            <div className="landing-proof">
              <div className="avatar-stack"><span>R</span><span>W</span><span>+</span></div>
              <p><strong>Designed to put makers first.</strong><br />A community-first idea in development.</p>
            </div>
          </div>
          <div className="landing-hero-visual" aria-label="Abstract illustration of textile swatches">
            <div className="visual-top-label"><span>THE REWAVE CYCLE</span><span>01 — 04</span></div>
            <div className="swatch swatch-sage"><span>REIMAGINE</span></div>
            <div className="swatch swatch-cream"><span>REMAKE</span></div>
            <div className="swatch swatch-rust"><span>REUSE</span></div>
            <div className="visual-stamp"><Recycle size={20} /><span>MAKE<br />LESS<br />WASTE</span></div>
            <div className="visual-bottom-label"><span>From leftover to loved</span><ArrowUpRight size={15} /></div>
          </div>
          <a className="scroll-cue" href="#mission"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} /></a>
        </section>

        <section className="mission-section" id="mission">
          <div className="mission-aside"><span>OUR NORTH STAR</span><span className="mission-line" /></div>
          <div className="mission-copy">
            <p className="eyebrow">A MORE CIRCULAR WAY FORWARD</p>
            <h2>Less textile waste.<br /><span>More room to thrive.</span></h2>
            <p>ReWave Nexus brings material discovery, creative guidance, and artisan-led commerce into one considered experience. The goal is simple: make it easier for good materials and skilled hands to find each other.</p>
            <Link className="underlined-link" to="/dashboard">Explore the workspace <ArrowRight size={15} /></Link>
          </div>
          <div className="mission-mark" aria-hidden="true"><div className="mark-ring"><Leaf size={32} /><span>GROW WITH CARE</span></div></div>
        </section>

        <section className="pillars-section" id="how-it-works">
          <div className="pillars-heading">
            <div><p className="eyebrow">THE REWAVE APPROACH</p><h2>Designed for the whole loop.</h2></div>
            <p>Thoughtful tools, rooted in real-world creativity and community capability.</p>
          </div>
          <div className="pillars-grid">
            {pillars.map(({ icon: Icon, title, text }, index) => (
              <article className="pillar-card" key={title}>
                <div className="pillar-top"><span>0{index + 1}</span><Icon size={20} /></div>
                <h3>{title}</h3><p>{text}</p>
                <span className="pillar-underline" />
              </article>
            ))}
          </div>
        </section>

        <section className="landing-join">
          <div className="join-orb join-orb-one" /><div className="join-orb join-orb-two" />
          <p className="eyebrow">A LITTLE CAN GO A LONG WAY</p>
          <h2>Let’s make room<br />for <em>what’s next.</em></h2>
          <p>Join the early community and help shape a more circular textile future.</p>
          <Link className="button button-cream" to="/register">Become part of ReWave <ArrowRight size={16} /></Link>
        </section>
      </main>
      <footer className="landing-footer">
        <Brand /><p>Better futures, woven together.</p><span>© 2026 ReWave Nexus AI · Prototype concept</span>
      </footer>
    </div>
  )
}
