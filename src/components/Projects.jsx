import { ArrowUpRight, Lock } from 'lucide-react'
import { PROJECTS } from '../data/content'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <Reveal as="div" className="section-head">
          <span className="section-kicker">04 / Major Projects</span>
          <h2 className="section-title">
            Projects I&apos;m <span className="gradient-text">proud of</span>
          </h2>
          <p className="section-sub">
            Built from scratch and verified live — each one opens directly in a new tab.
          </p>
        </Reveal>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <Reveal as="article" className="project-card glass-card" delay={index * 120} key={project.name}>
              <div className="project-media">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.name} project preview`}
                    width="1200"
                    height="750"
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
                    }}
                  />
                ) : null}
                {!project.image && (
                  <div className="project-placeholder">
                    <span className="project-mono">{project.name.slice(0, 3).toUpperCase()}</span>
                    <span className="project-placeholder-note">Preview image not yet added</span>
                  </div>
                )}
                <span className="project-index" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>

              <div className="project-body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                {project.live && project.liveUrl ? (
                  <a
                    className="btn btn-primary project-btn"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} in a new tab`}
                  >
                    {project.buttonLabel}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                ) : (
                  <button className="btn btn-ghost project-btn project-btn-disabled" disabled aria-label="No live deployment available">
                    {project.buttonLabel}
                    <Lock size={15} aria-hidden="true" />
                    <span className="btn-tag">no live site</span>
                  </button>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
