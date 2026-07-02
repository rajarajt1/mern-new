// SVG progress ring. Per the meter spec, the unfilled track is a soft step
// of the same hue (via color-mix in .ring__track), never a neutral gray.
export function ProgressRing({ pct, size = 64, stroke = 6, colorVar = '--accent', label, labelSize = 14 }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const clamped = Math.max(0, Math.min(100, pct))
  const offset = c * (1 - clamped / 100)

  return (
    <div
      className="ring"
      style={{ width: size, height: size, '--rc': `var(${colorVar})` }}
      role="img"
      aria-label={`${Math.round(clamped)} percent complete`}
    >
      <svg width={size} height={size}>
        <circle className="ring__track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} />
        <circle
          className="ring__fill"
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      {label !== undefined ? (
        <span className="ring__label" style={{ fontSize: labelSize }}>
          {label}
        </span>
      ) : (
        <span className="ring__label" style={{ fontSize: labelSize }}>
          {Math.round(clamped)}%
        </span>
      )}
    </div>
  )
}
