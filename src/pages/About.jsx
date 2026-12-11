import { PageHeader, SectionHead, IconCard, ExpertCard, CtaBand } from '../components/Ui.jsx'
import { services, approaches, experts, facilities, whyUs } from '../data.js'

const stats = [['10+', 'years of practice'], ['8,000+', 'patients treated'], ['6', 'specialised clinics'], ['96%', 'report better movement']]

export default function About() {
  return (
    <>
      <PageHeader title="About Kinetic Physio & Rehab" text="A patient-first rehabilitation center in Lajpat Nagar, New Delhi." />

      <section className="section container two-col">
        <div>
          <h2>Our story</h2>
          <p>Kinetic Physio began in 2014 with two therapists and one treatment room. Today we are a team of qualified physiotherapists treating orthopedic, sports, neurological and cardiac conditions under one roof.</p>
          <p>We believe recovery works best when patients understand their condition and take part in their own treatment.</p>
        </div>
        <div className="stats">
          {stats.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}
        </div>
      </section>

      <section className="section alt">
        <div className="container grid g2">
          <article className="card"><h3>Our mission</h3><p>To restore movement, reduce pain and give every patient the confidence to return to the life they want, through ethical, evidence-based care.</p></article>
          <article className="card"><h3>Our vision</h3><p>To be the most trusted rehabilitation center in Delhi, known for measurable outcomes and compassionate care.</p></article>
        </div>
      </section>

      <section className="section container">
        <SectionHead title="Services and specialisations" text="Each service is led by a therapist trained in that area." />
        <div className="grid g3">{services.map(s => <IconCard key={s.title} icon={s.icon} title={s.title} text={s.detail} />)}</div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead title="Treatment methods and rehabilitation approach" text="We combine hands-on care, guided exercise and technology." />
          <ul className="methods">
            <li>Manual therapy and joint mobilisation</li>
            <li>Progressive strengthening and mobility programs</li>
            <li>Electrotherapy: ultrasound, TENS and laser</li>
            <li>Gait, balance and posture retraining</li>
            <li>Education and home exercise plans</li>
          </ul>
          <ol className="steps">{approaches.map(a => <li key={a.title}><h3>{a.title}</h3><p>{a.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="section container">
        <SectionHead title="Physiotherapist profiles" text="Qualifications and areas of focus." />
        <div className="grid g3">{experts.map(e => <ExpertCard key={e.name} expert={e} />)}</div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead title="Why patients choose us" />
          <div className="grid g4">{whyUs.map(w => <IconCard key={w.title} {...w} />)}</div>
        </div>
      </section>

      <section className="section container">
        <SectionHead title="Facilities and patient care" text="Comfort, privacy and safety in every visit." />
        <div className="grid g4">{facilities.map(f => <IconCard key={f.title} {...f} />)}</div>
      </section>

      <CtaBand title="Have a question about your condition?" text="Book an assessment or send an enquiry and a therapist will get back to you." />
    </>
  )
}
