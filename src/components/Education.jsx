import { CheckCircle2, GraduationCap } from 'lucide-react'
import { EDUCATION } from '../data/content'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <Reveal as="div" className="section-head">
          <span className="section-kicker">02 / Education</span>
          <h2 className="section-title">
            The academic <span className="gradient-text">journey so far</span>
          </h2>
        </Reveal>

        <ol className="timeline">
          {EDUCATION.map((entry, index) => (
            <Reveal
              as="li"
              className="timeline-item"
              delay={index * 110}
              key={entry.id}
            >
              <span className="timeline-node" aria-hidden="true">
                <GraduationCap size={17} />
              </span>

              <div className="timeline-card glass-card">
                <div className="timeline-logo">
                  <img
                    src={entry.logo}
                    alt={`${entry.institution} logo`}
                    width="100"
                    height="100"
                    loading="lazy"
                    decoding="async"
                    style={{ objectFit: 'contain' }}
                  />
                </div>

                <div className="timeline-body">
                  <h3>{entry.institution}</h3>
                  <div className="timeline-meta">
                    <span className="chip chip-quiet">{entry.qualification}</span>
                    <span className="chip chip-status">
                      <CheckCircle2 size={13} aria-hidden="true" />
                      {entry.status}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
