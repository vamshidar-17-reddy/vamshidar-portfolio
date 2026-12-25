import { Mail } from 'lucide-react'
import { IDENTITY } from '../data/content'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-layout">
        <Reveal as="div" className="contact-copy glass-card" delay={0}>
          <span className="section-kicker">06 / Get in Touch</span>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">connect</span>
          </h2>
          <p>
            I&apos;m V Vamshidar Reddy — a first-year B.Tech student, programmer, and aspiring HFT
            developer interested in mathematics, computer science, and financial markets.
          </p>
          <p className="contact-invite">
            Whether you have a question, a collaboration idea, or just want to talk tech,
            I&apos;d love to hear from you.
          </p>

          <div className="contact-actions" style={{ marginTop: '1.5rem' }}>
            <a className="btn btn-primary" href={`mailto:${IDENTITY.email}`}>
              <Mail size={18} aria-hidden="true" />
              Email Me
            </a>
          </div>
        </Reveal>

        <Reveal as="form" className="contact-form glass-card" delay={110} onSubmit={(event) => {
          event.preventDefault()
          const form = event.currentTarget
          const submit = form.querySelector('button[type="submit"]')
          const original = submit.innerHTML
          submit.innerHTML = 'Sending…'
          submit.disabled = true
          setTimeout(() => {
            submit.innerHTML = 'Message Sent'
            setTimeout(() => {
              submit.innerHTML = original
              submit.disabled = false
              form.reset()
            }, 1400)
          }, 900)
        }}>
          <span className="section-kicker visually-hidden">Contact Form</span>
          <h2 className="section-title visually-hidden">Send me a message</h2>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>
            <div className="form-field form-field-full">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                required
                placeholder="Tell me what&apos;s on your mind…"
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-full">
            Send Message
            <span className="arrow" aria-hidden="true">→</span>
          </button>
          <p className="form-note">
            This is a frontend-only demonstration. Your message will not be delivered unless you
            connect a backend or form service.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
