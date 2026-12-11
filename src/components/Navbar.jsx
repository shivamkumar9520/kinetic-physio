import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { center } from '../data.js'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/contact', label: 'Contact us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="nav">
      <div className="container nav-row">
        <Link to="/" className="logo" onClick={close}>Kinetic<span>Physio</span></Link>
        <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end onClick={close}>{l.label}</NavLink>
          ))}
          <Link to="/contact#appointment" className="btn btn-sun" onClick={close}>Book appointment</Link>
        </nav>
      </div>
      <p className="visually-hidden">{center.name}</p>
    </header>
  )
}
