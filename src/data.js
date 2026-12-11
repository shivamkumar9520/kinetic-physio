import { Activity, Bone, Brain, HeartPulse, Dumbbell, Hand, Clock, ShieldCheck, Users, Stethoscope } from 'lucide-react'

export const center = {
  name: 'Kinetic Physio & Rehab',
  phone: '+91 98765 43210',
  email: 'care@kineticphysio.example',
  address: '24, Rehab Lane, Lajpat Nagar II, New Delhi 110024',
  hours: 'Mon to Sat, 8:00 AM to 8:00 PM',
  social: [
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
  ],
}

export const services = [
  { icon: Bone, title: 'Orthopedic Rehabilitation', text: 'Recovery after fractures, joint replacements and ligament surgery.', detail: 'Structured programs for knee, hip, shoulder and spine surgery, with milestones reviewed every week.' },
  { icon: Dumbbell, title: 'Sports Injury Care', text: 'Safe return to play for athletes and weekend runners.', detail: 'Sprains, tendinopathy, ACL and muscle tears, with sport-specific strength and agility drills.' },
  { icon: Brain, title: 'Neuro Rehabilitation', text: 'Movement retraining after stroke, nerve injury or Parkinson\'s.', detail: 'Balance, gait and coordination training to rebuild independence in daily tasks.' },
  { icon: Hand, title: 'Manual Therapy', text: 'Hands-on techniques that ease pain and restore motion.', detail: 'Joint mobilisation, soft tissue release and myofascial work for neck, back and limb pain.' },
  { icon: Activity, title: 'Back & Neck Pain Clinic', text: 'Lasting relief for desk-job and posture-related pain.', detail: 'Posture assessment, ergonomic advice and core stabilisation exercise plans.' },
  { icon: HeartPulse, title: 'Cardiac & Chest Physio', text: 'Breathing and endurance programs after heart or lung illness.', detail: 'Graded exercise and breathing techniques supervised by trained physiotherapists.' },
]

export const approaches = [
  { title: 'Assess', text: 'A 45-minute evaluation of your movement, pain and goals.' },
  { title: 'Plan', text: 'A written plan with clear targets and a realistic timeline.' },
  { title: 'Treat', text: 'One-to-one sessions using manual therapy, exercise and modalities.' },
  { title: 'Sustain', text: 'A home program and follow-ups so the recovery lasts.' },
]

export const experts = [
  { name: 'Dr. Ananya Sharma', role: 'Head Physiotherapist', degree: 'MPT (Orthopedics), 12 years', focus: 'Joint replacement and spine rehabilitation' },
  { name: 'Dr. Rohan Mehta', role: 'Sports Physiotherapist', degree: 'MPT (Sports), 8 years', focus: 'ACL recovery and return-to-play testing' },
  { name: 'Dr. Priya Nair', role: 'Neuro Physiotherapist', degree: 'MPT (Neurology), 9 years', focus: 'Stroke recovery and balance training' },
]

export const testimonials = [
  { name: 'Vikram S.', text: 'I walked into my first session with a knee brace. Ten weeks later I played cricket again.', treatment: 'ACL recovery' },
  { name: 'Meena K.', text: 'My back pain had lasted three years. The posture plan and exercises fixed it in a month.', treatment: 'Back pain clinic' },
  { name: 'Arjun P.', text: 'My father regained confidence walking after his stroke. The team was patient throughout.', treatment: 'Neuro rehabilitation' },
]

export const facilities = [
  { icon: Stethoscope, title: 'Modern equipment', text: 'Ultrasound, TENS, laser therapy and traction units.' },
  { icon: Dumbbell, title: 'Exercise studio', text: 'Resistance machines, balance boards and a gait track.' },
  { icon: ShieldCheck, title: 'Hygienic private rooms', text: 'Sanitised cubicles for one-to-one care.' },
  { icon: Clock, title: 'Flexible timings', text: 'Open early and late, including home visits on request.' },
]

export const whyUs = [
  { icon: Users, title: 'Specialist-led care', text: 'Every patient is treated by a qualified MPT, never an assistant alone.' },
  { icon: Activity, title: 'Measured progress', text: 'We record range of motion and strength so you can see improvement.' },
  { icon: Clock, title: 'Short waiting time', text: 'Appointments start on time, usually within 24 hours of booking.' },
  { icon: HeartPulse, title: 'Plans that fit life', text: 'Home exercise programs built around your work and family routine.' },
]
