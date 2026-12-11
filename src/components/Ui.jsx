import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

export const SectionHead = ({ title, text }) => (
  <div className="section-head">
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>
)

export const PageHeader = ({ title, text }) => (
  <section className="page-header">
    <div className="container">
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  </section>
)

export const IconCard = ({ icon: Icon, title, text, children }) => (
  <article className="card">
    <span className="icon"><Icon size={24} /></span>
    <h3>{title}</h3>
    <p>{text}</p>
    {children}
  </article>
)

export const initials = name => name.replace('Dr. ', '').split(' ').map(w => w[0]).join('')

export const ExpertCard = ({ expert, showFocus = true }) => (
  <article className="card expert">
    <div className="avatar" aria-hidden="true">{initials(expert.name)}</div>
    <h3>{expert.name}</h3>
    <strong>{expert.role}</strong>
    <p>{expert.degree}</p>
    {showFocus && <p className="muted">{expert.focus}</p>}
  </article>
)

export const Testimonial = ({ t }) => (
  <figure className="card quote">
    <div className="stars" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
    </div>
    <blockquote>{t.text}</blockquote>
    <figcaption><strong>{t.name}</strong> <span className="muted">{t.treatment}</span></figcaption>
  </figure>
)

export const CtaBand = ({ title = 'Ready to move without pain?', text = 'Book a first assessment or send us your question. We reply within a few hours.' }) => (
  <section className="cta">
    <div className="container cta-row">
      <div><h2>{title}</h2><p>{text}</p></div>
      <div className="btn-row">
        <Link className="btn btn-sun" to="/contact#appointment">Book appointment</Link>
        <a className="btn btn-ghost" href="tel:+919876543210">Call us</a>
      </div>
    </div>
  </section>
)
