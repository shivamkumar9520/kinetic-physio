import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import RomDial from '../components/RomDial.jsx'
import { SectionHead, IconCard, ExpertCard, Testimonial, CtaBand } from '../components/Ui.jsx'
import { center, services, approaches, experts, testimonials, facilities } from '../data.js'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Move better. Recover fully. Stay strong.</h1>
            <p className="lead">Kinetic Physio & Rehab helps you recover from injury, surgery and chronic pain with one-to-one care from specialist physiotherapists in New Delhi.</p>
            <div className="btn-row">
              <Link className="btn btn-sun" to="/contact#appointment">Book appointment</Link>
              <Link className="btn btn-ghost" to="/about">Explore our care</Link>
            </div>
          </div>
          <RomDial />
        </div>
      </section>

      <section className="section container intro">
        <SectionHead title="A clinic built around your recovery" />
        <p>Since 2014 we have treated more than 8,000 patients, from school athletes to senior citizens. Each plan starts with a thorough assessment and is guided by research, not routine. You get a clear goal, a named therapist and honest updates on your progress.</p>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead title="Our physiotherapy services" text="Treatment for the most common causes of pain and lost movement." />
          <div className="grid g3">{services.map(s => <IconCard key={s.title} {...s} />)}</div>
        </div>
      </section>

      <section className="section container">
        <SectionHead title="How we treat" text="Four steps from first visit to lasting recovery." />
        <ol className="steps">
          {approaches.map(a => <li key={a.title}><h3>{a.title}</h3><p>{a.text}</p></li>)}
        </ol>
        <p className="specs"><strong>Specialisations:</strong> orthopedic and post-surgical rehab, sports injuries, neuro rehabilitation, spine care and cardiopulmonary physiotherapy.</p>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead title="Meet our experts" text="Qualified specialists who explain every step." />
          <div className="grid g3">{experts.map(e => <ExpertCard key={e.name} expert={e} />)}</div>
        </div>
      </section>

      <section className="section container">
        <SectionHead title="What patients say" />
        <div className="grid g3">{testimonials.map(t => <Testimonial key={t.name} t={t} />)}</div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead title="Facilities" text="A clean, modern space equipped for every stage of rehab." />
          <div className="grid g4">{facilities.map(f => <IconCard key={f.title} {...f} />)}</div>
        </div>
      </section>

      <CtaBand />

      <section className="section container contact-strip">
        <a href={`tel:${center.phone.replace(/\s/g, '')}`}><Phone /> {center.phone}</a>
        <a href={`mailto:${center.email}`}><Mail /> {center.email}</a>
        <span><MapPin /> {center.address}</span>
      </section>
    </>
  )
}
