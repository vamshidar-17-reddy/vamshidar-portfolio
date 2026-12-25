import { ArrowDownRight, ArrowUpRight, Compass, Mail, Sigma, Sparkles } from 'lucide-react'
import { IDENTITY } from '../data/content'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-ambient" aria-hidden="true">
        <span className="orb orb-one" />
        <span className="orb orb-two" />
        <span className="orb orb-three" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <Reveal as="div" className="eyebrow-row" delay={0}>
            <span className="status-dot" aria-hidden="true" />
            <span className="eyebrow">{IDENTITY.eyebrow}</span>
          </Reveal>

          <Reveal as="h1" className="hero-title" delay={90}>
            <span className="hero-hello">Hello, I&apos;m{' '}</span>
            <span className="hero-name gradient-text">V Vamshidar Reddy</span>
          </Reveal>

          <Reveal as="p" className="hero-subtitle" delay={170}>
            {IDENTITY.subtitle}
          </Reveal>

          <Reveal as="p" className="hero-intro" delay={240}>
            I&apos;m a first-year engineering student drawn to the elegance of programming, the
            rigor of mathematics, and the pace of modern technology. I enjoy turning ideas into
            working software and exploring how quantitative thinking meets financial markets —
            with a long-term interest in high-frequency trading and the systems behind it.
          </Reveal>

          <Reveal as="div" className="hero-actions" delay={310}>
            <a className="btn btn-primary btn-lg" href="#projects">
              <Compass size={18} aria-hidden="true" />
              Explore My Work
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost btn-lg" href="#contact">
              <Mail size={18} aria-hidden="true" />
              Contact Me
            </a>
          </Reveal>

          <Reveal as="div" className="hero-interests" delay={380}>
            <span><Sigma size={14} aria-hidden="true" /> Mathematics</span>
            <span><Sparkles size={14} aria-hidden="true" /> Computer Science</span>
            <span><ArrowDownRight size={14} aria-hidden="true" /> Financial Markets</span>
          </Reveal>
        </div>

        <Reveal as="div" className="hero-visual" delay={200}>
          <div className="portrait-stage">
            <div className="portrait-ring ring-outer" aria-hidden="true" />
            <div className="portrait-ring ring-inner" aria-hidden="true" />
            <div className="portrait-frame">
              <img
                src={IDENTITY.profileImage}
                alt="V Vamshidar Reddy — profile photo placeholder"
                width="600"
                height="720"
                fetchPriority="high"
              />
              <div className="portrait-shine" aria-hidden="true" />
            </div>
            <div className="portrait-tag portrait-tag-top">
              <span className="tag-dot" aria-hidden="true" />
              Programmer &amp; Builder
            </div>
            <div className="portrait-tag portrait-tag-bottom">
              <span className="tag-dot tag-dot-gold" aria-hidden="true" />
              Aspiring HFT Developer
            </div>
          </div>
        </Reveal>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to About section">
        <span>Scroll to explore</span>
        <span className="scroll-cue-line" aria-hidden="true" />
      </a>
    </section>
  )
}
