import { useState } from 'react'

// Interactive range-of-motion dial: drag the slider to lift the arm.
export default function RomDial() {
  const [angle, setAngle] = useState(90)
  const rad = (angle * Math.PI) / 180
  const cx = 130, cy = 120, r = 90
  const x = cx + r * Math.sin(rad)
  const y = cy + r * Math.cos(rad)
  return (
    <div className="rom">
      <svg viewBox="0 0 260 230" role="img" aria-label={`Arm raised to ${angle} degrees`}>
        <path d={`M ${cx} ${cy + r} A ${r} ${r} 0 0 0 ${x} ${y}`} className="rom-arc" />
        <line x1={cx} y1={cy} x2={cx} y2={cy + r} className="rom-ref" />
        <line x1={cx} y1={cy} x2={x} y2={y} className="rom-arm" />
        <circle cx={cx} cy={cy} r="10" className="rom-joint" />
        <circle cx={x} cy={y} r="7" className="rom-hand" />
        <text x={cx} y="40" textAnchor="middle" className="rom-num">{angle}°</text>
      </svg>
      <label htmlFor="rom">Shoulder range of motion</label>
      <input id="rom" type="range" min="0" max="180" value={angle} onChange={e => setAngle(+e.target.value)} />
      <p>A healthy shoulder lifts about 180°. Try it, then see how we track yours.</p>
    </div>
  )
}
