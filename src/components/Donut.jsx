export default function Donut({ data, size = 168, thickness = 22, children }) {
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  const total = data.reduce((s, d) => s + d.value, 0)
  const gap = 2.5
  let offset = 0
  return (
    <div className="donut" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Spending by category">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#EEF1F6" strokeWidth={thickness} />
        {data.map((d, i) => {
          const len = (d.value / total) * c
          const seg = (
            <circle
              key={d.label}
              className="donut__seg"
              style={{ animationDelay: `${i * 70}ms` }}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth={thickness}
              strokeDasharray={`${Math.max(len - gap, 0.5)} ${c}`}
              strokeDashoffset={-offset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          )
          offset += len
          return seg
        })}
      </svg>
      <div className="donut__center">{children}</div>
    </div>
  )
}
