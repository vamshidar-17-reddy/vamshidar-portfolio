import { Code2, Cpu, LayoutPanelTop, TrendingUp } from 'lucide-react'
import { SKILL_GROUPS } from '../data/content'
import Reveal from './Reveal'

const GROUP_ICONS = {
  code: Code2,
  layout: LayoutPanelTop,
  cpu: Cpu,
  trend: TrendingUp,
}

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <Reveal as="div" className="section-head">
          <span className="section-kicker">03 / Technical Skills</span>
          <h2 className="section-title">
            Tools I <span className="gradient-text">work with</span>
          </h2>
          <p className="section-sub">
            The skills I am actively learning, practising, and building with — presented
            honestly, with no invented percentages.
          </p>
        </Reveal>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, groupIndex) => {
            const GroupIcon = GROUP_ICONS[group.icon]
            return (
              <Reveal
                as="article"
                className="skill-group glass-card"
                delay={groupIndex * 90}
                key={group.title}
              >
                <header className="skill-group-head">
                  <span className="icon-tile" aria-hidden="true">
                    <GroupIcon size={18} />
                  </span>
                  <h3>{group.title}</h3>
                </header>

                <ul className="skill-list">
                  {group.skills.map((skill, skillIndex) => (
                    <li className="skill-item" key={skill.name} style={{ '--i': skillIndex }}>
                      <div className="skill-item-top">
                        {skill.image ? (
                          <img
                            className="skill-img"
                            src={skill.image}
                            alt={`${skill.name} logo`}
                            width="48"
                            height="48"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <span className="skill-fallback">?</span>
                        )}
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-status">{skill.status}</span>
                      </div>
                      <p className="skill-note">{skill.note}</p>
                      <span className="skill-indicator" aria-hidden="true">
                        <span className="skill-indicator-fill" />
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
