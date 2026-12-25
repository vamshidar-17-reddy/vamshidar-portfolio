import { Binary, Code2, LineChart } from 'lucide-react'
import Reveal from './Reveal'

const PILLARS = [
  {
    icon: Code2,
    image: './images/about-coding.jpg',
    title: 'Programming & Building',
    text: 'From Java fundamentals to web technologies, I learn best by building projects and turning concepts into real interfaces.',
  },
  {
    icon: Binary,
    image: './images/about-math-dsa.jpg',
    title: 'Mathematics & DSA',
    text: 'Problem-solving, logical structure, and Data Structures and Algorithms shape the way I think about software.',
  },
  {
    icon: LineChart,
    image: './images/about-finance.jpg',
    title: 'Markets & Quantitative Finance',
    text: 'I am curious about high-frequency trading, algorithmic strategies, and the technology that powers modern financial markets.',
  },
]

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <Reveal as="div" className="section-head">
          <span className="section-kicker">About Me</span>
          <h2 className="section-title">About Me</h2>
        </Reveal>

        <div className="about-layout">
          <Reveal as="div" className="about-copy glass-card" delay={80}>
            <p>
              I am a first-year B.Tech student at KL University with a strong interest in
              programming, mathematics, problem-solving, financial markets, and technology.
              My background in Java gave me a solid starting point, and I am continuously
              expanding into Python, JavaScript, web development, and Data Structures and
              Algorithms.
            </p>
            <p>
              What excites me most is the intersection of disciplines: how mathematical models,
              efficient code, and thoughtful engineering come together — especially in
              high-frequency trading, quantitative finance, and algorithmic trading. I am
              still early in my journey, and that is exactly what makes it compelling.
            </p>
            <p>
              I enjoy building projects, learning new technologies, exploring innovative ideas,
              and steadily sharpening my technical skills with every thing I create.
            </p>
            <div className="about-signature">
              <span className="signature-line" aria-hidden="true" />
              <span>Always learning. Always building.</span>
            </div>
          </Reveal>

          <div className="about-pillars">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <Reveal as="article" className="pillar-card glass-card" delay={140 + index * 90} key={pillar.title}>
                  <div className="pillar-image">
                    {pillar.image ? (
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        width="200"
                        height="120"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className="icon-tile" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                    )}
                  </div>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
