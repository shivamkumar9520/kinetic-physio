import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import { PageHeader } from '../components/Ui.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { center } from '../data.js'

const icons = { Facebook, Instagram, LinkedIn: Linkedin, YouTube: Youtube }

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact us" text="Send an enquiry or request an appointment. We reply the same day." />
      <section className="section container contact-grid">
        <ContactForm />
        <aside className="card info">
          <h3>Visit or call</h3>
          <a href={`tel:${center.phone.replace(/\s/g, '')}`}><Phone size={18} /> {center.phone}</a>
          <a href={`mailto:${center.email}`}><Mail size={18} /> {center.email}</a>
          <span><MapPin size={18} /> {center.address}</span>
          <span><Clock size={18} /> {center.hours}</span>
          <h3>Follow us</h3>
          <div className="social dark">
            {center.social.map(s => {
              const Icon = icons[s.label]
              return <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}><Icon size={20} /></a>
            })}
          </div>
        </aside>
      </section>
    </>
  )
}
