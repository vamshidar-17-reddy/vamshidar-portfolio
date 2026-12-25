import {
  BookOpen,
  CandlestickChart,
  Flag,
  Goal,
  Trophy,
} from 'lucide-react'
import { HOBBIES } from '../data/content'
import Reveal from './Reveal'

/** Small hand-drawn glyphs for sports without a matching stock icon. */
const CustomGlyphs = {
  cricket: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.5 3.5 20.5 9.5" />
      <path d="M13 5 5 13l-2 5 5-2 8-8z" />
      <circle cx="7.5" cy="16.5" r="3.4" />
      <path d="M5.6 15.1c1.2.8 2.5 1.4 3.8 1.7" />
    </svg>
  ),
  shuttle: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3.2 16 9l-4 2.4L8 9z" />
      <path d="M8 9 4.6 12.4 8 13l4-1.6 4 1.6 3.4-.6L16 9" />
      <circle cx="12" cy="17.6" r="3.2" />
      <path d="M10.4 15.2 12 14.4l1.6.8" />
    </svg>
  ),
}

const ICONS = {
  cricket: CustomGlyphs.cricket,
  markets: <CandlestickChart size={24} aria-hidden="true" />,
  book: <BookOpen size={24} aria-hidden="true" />,
  flag: <Flag size={24} aria-hidden="true" />,
  trophy: <Trophy size={24} aria-hidden="true" />,
  ball: <Goal size={24} aria-hidden="true" />,
  shuttle: CustomGlyphs.shuttle,
}

export default function Hobbies() {
  return (
    <section id="hobbies" className="section hobbies-section">
      <div className="container">
        <Reveal as="div" className="section-head">
          <span className="section-kicker">05 / Hobbies &amp; Interests</span>
          <h2 className="section-title">
            Beyond the <span className="gradient-text">code</span>
          </h2>
          <p className="section-sub">
            The passions that keep me curious, competitive, and inspired.
          </p>
        </Reveal>

        <div className="hobbies-grid">
          {HOBBIES.map((hobby, index) => (
            <Reveal
              as="article"
              className="hobby-card glass-card"
              delay={index * 70}
              key={hobby.title}
            >
              <span className="hobby-icon" aria-hidden="true">
                {ICONS[hobby.icon]}
              </span>
              <h3>{hobby.title}</h3>
              <p>{hobby.caption}</p>
              <span className="hobby-index" aria-hidden="true">
                0{index + 1}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
