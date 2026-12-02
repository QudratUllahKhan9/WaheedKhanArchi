const words = [
  'Architecture',
  'Interior',
  'Digital',
  'Masterplanning',
  'Adaptive reuse',
  'Visualisation'
]

export default function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i} className="marquee-item">
            {w}
            <span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
