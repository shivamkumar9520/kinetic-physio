import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import { center } from '../data.js'

const icons = { Facebook, Instagram, LinkedIn: Linkedin, YouTube: Youtube }

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="logo light">Kinetic<span>Physio</span></div>
          <p>Evidence-based physiotherapy and rehabilitation for every stage of recovery.</p>
        </div>
        <div>
          <h4>Pages</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact us</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${center.phone.replace(/\s/g, '')}`}><Phone size={16} /> {center.phone}</a>
          <a href={`mailto:${center.email}`}><Mail size={16} /> {center.email}</a>
          <span><MapPin size={16} /> {center.address}</span>
        </div>
        <div>
          <h4>Follow us</h4>
          <div className="social">
            {center.social.map(s => {
              const Icon = icons[s.label]
              return <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}><Icon size={20} /></a>
            })}
          </div>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {center.name}. All rights reserved.</p>
    </footer>
  )
}
