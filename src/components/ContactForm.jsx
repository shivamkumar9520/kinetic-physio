import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { services } from '../data.js'

const empty = { name: '', email: '', phone: '', message: '', appointment: false, date: '', service: '' }

export function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name (at least 2 letters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Enter a valid email, for example name@example.com.'
  if (!/^[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, '').replace(/^(\+91|0)/, ''))) e.phone = 'Enter a 10-digit Indian mobile number starting with 6 to 9.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters so we can help.'
  if (v.appointment) {
    if (!v.date) e.date = 'Choose a preferred date.'
    else if (new Date(v.date) < new Date(new Date().toDateString())) e.date = 'Choose today or a future date.'
    if (!v.service) e.service = 'Select a service.'
  }
  return e
}

export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = ev => {
    const { name, value, type, checked } = ev.target
    const next = { ...values, [name]: type === 'checkbox' ? checked : value }
    setValues(next)
    if (errors[name]) setErrors(validate(next))
    setSent(false)
  }

  const submit = ev => {
    ev.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      setSent(true)
      setValues(empty) // Frontend-only project: a real API call would go here.
    }
  }

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {props.as === 'textarea'
        ? <textarea id={name} name={name} rows="4" value={values[name]} onChange={change} aria-invalid={!!errors[name]} />
        : <input id={name} name={name} value={values[name]} onChange={change} aria-invalid={!!errors[name]} {...props} />}
      {errors[name] && <small className="error" role="alert">{errors[name]}</small>}
    </div>
  )

  return (
    <form className="card form" onSubmit={submit} noValidate>
      {sent && <p className="success" role="status"><CheckCircle2 size={20} /> Thank you. We received your message and will call you soon.</p>}
      {field('name', 'Full name', { autoComplete: 'name' })}
      <div className="two">
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', placeholder: '98765 43210' })}
      </div>
      {field('message', 'Message', { as: 'textarea' })}
      <label className="check" id="appointment">
        <input type="checkbox" name="appointment" checked={values.appointment} onChange={change} />
        I want to request an appointment
      </label>
      {values.appointment && (
        <div className="two">
          {field('date', 'Preferred date', { type: 'date' })}
          <div className="field">
            <label htmlFor="service">Service</label>
            <select id="service" name="service" value={values.service} onChange={change} aria-invalid={!!errors.service}>
              <option value="">Select a service</option>
              {services.map(s => <option key={s.title}>{s.title}</option>)}
            </select>
            {errors.service && <small className="error" role="alert">{errors.service}</small>}
          </div>
        </div>
      )}
      <button className="btn btn-primary" type="submit">Send message</button>
    </form>
  )
}
