// Hand-drawn 24×24 stroke icon set (Lucide-style geometry) so the whole
// guide ships without an icon dependency.

const P = (d, key) => <path key={key} d={d} />

const ICONS = {
  home: [P('M3 10.5 12 3l9 7.5', 0), P('M5 9.7V21h14V9.7', 1), P('M9.5 21v-6.5h5V21', 2)],
  map: [P('M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z', 0), P('M9 4v14', 1), P('M15 6v14', 2)],
  book: [P('M4 19.5A2.5 2.5 0 0 1 6.5 17H20', 0), P('M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z', 1)],
  search: [<circle key={0} cx="11" cy="11" r="7" />, P('m21 21-4.3-4.3', 1)],
  sun: [
    <circle key={0} cx="12" cy="12" r="4" />,
    P('M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4', 1),
  ],
  moon: [P('M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z', 0)],
  menu: [P('M4 6h16M4 12h16M4 18h16', 0)],
  x: [P('M18 6 6 18M6 6l12 12', 0)],
  'arrow-right': [P('M5 12h14', 0), P('m13 6 6 6-6 6', 1)],
  'arrow-left': [P('M19 12H5', 0), P('m11 18-6-6 6-6', 1)],
  'chevron-right': [P('m9 6 6 6-6 6', 0)],
  check: [P('m5 12.5 5 5L19 7', 0)],
  'check-circle': [<circle key={0} cx="12" cy="12" r="9" />, P('m8.5 12.2 2.5 2.5 4.8-5.4', 1)],
  circle: [<circle key={0} cx="12" cy="12" r="9" />],
  clock: [<circle key={0} cx="12" cy="12" r="9" />, P('M12 7v5l3.2 1.9', 1)],
  zap: [P('M13 2 4.5 13.5H11L9.5 22 19 10.5h-6.5L13 2z', 0)],
  target: [<circle key={0} cx="12" cy="12" r="9" />, <circle key={1} cx="12" cy="12" r="5" />, <circle key={2} cx="12" cy="12" r="1.2" />],
  code: [P('m8 7-5 5 5 5', 0), P('m16 7 5 5-5 5', 1)],
  terminal: [<rect key={0} x="3" y="4" width="18" height="16" rx="2.5" />, P('m7 9 3 3-3 3', 1), P('M13 15h4', 2)],
  server: [
    <rect key={0} x="3" y="4" width="18" height="7" rx="2" />,
    <rect key={1} x="3" y="13" width="18" height="7" rx="2" />,
    P('M7 7.5h.01M7 16.5h.01', 2),
  ],
  database: [
    <ellipse key={0} cx="12" cy="5.5" rx="8" ry="3" />,
    P('M4 5.5V12c0 1.7 3.6 3 8 3s8-1.3 8-3V5.5', 1),
    P('M4 12v6.5c0 1.7 3.6 3 8 3s8-1.3 8-3V12', 2),
  ],
  atom: [
    <circle key={0} cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />,
    <ellipse key={1} cx="12" cy="12" rx="9.5" ry="4" />,
    <ellipse key={2} cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />,
    <ellipse key={3} cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />,
  ],
  hexagon: [P('M12 2.5 20.2 7v10L12 21.5 3.8 17V7L12 2.5z', 0), P('M12 6.8v4.9l4.2 2.5', 1)],
  globe: [<circle key={0} cx="12" cy="12" r="9" />, P('M3 12h18', 1), P('M12 3c2.8 2.6 4 5.7 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.7-4-9s1.2-6.4 4-9z', 2)],
  layers: [P('m12 3 9 5-9 5-9-5 9-5z', 0), P('m4.6 12.1-1.6.9 9 5 9-5-1.6-.9', 1), P('m4.6 16.1-1.6.9 9 5 9-5-1.6-.9', 2)],
  rocket: [
    P('M4.6 16.4c-1.7 1.7-2.1 5-2.1 5s3.3-.4 5-2.1', 0),
    P('M12.5 15.5 8.5 11.5c1.8-5 5.3-8.6 12-9.5-.9 6.7-4.5 10.2-9.5 12z', 1),
    P('M15.5 5.5a2 2 0 1 0 3 3', 2),
    P('M9 12.5 5.5 14c.6-2.6 1.6-4.7 3-6.5M11.5 15 10 18.5c2.6-.6 4.7-1.6 6.5-3', 3),
  ],
  trophy: [
    P('M8 21h8M12 17.5V21', 0),
    P('M7 4h10v6a5 5 0 0 1-10 0V4z', 1),
    P('M7 6H4a3 3 0 0 0 3.4 4M17 6h3a3 3 0 0 1-3.4 4', 2),
  ],
  external: [P('M14 4h6v6', 0), P('M20 4 11.5 12.5', 1), P('M18 14v6H4V6h6', 2)],
  copy: [<rect key={0} x="9" y="9" width="12" height="12" rx="2.5" />, P('M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1', 1)],
  sparkles: [
    P('M12 4 13.8 9.2 19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8L12 4z', 0),
    P('M19 3v3M20.5 4.5h-3', 1),
    P('M5 17v3M6.5 18.5h-3', 2),
  ],
  list: [P('M9 6h12M9 12h12M9 18h12', 0), P('M4 6h.01M4 12h.01M4 18h.01', 1)],
  award: [<circle key={0} cx="12" cy="9" r="5.5" />, P('m8.8 13.7-1.6 7.6 4.8-2.8 4.8 2.8-1.6-7.6', 1)],
  refresh: [P('M21 12a9 9 0 1 1-2.6-6.4', 0), P('M21 3v5h-5', 1)],
  bulb: [
    P('M9.5 18h5', 0),
    P('M10.5 21h3', 1),
    P('M12 3a6 6 0 0 1 3.7 10.7c-.7.6-1.2 1.4-1.2 2.3h-5c0-.9-.5-1.7-1.2-2.3A6 6 0 0 1 12 3z', 2),
  ],
  alert: [P('M12 3.5 2.5 20h19L12 3.5z', 0), P('M12 10v4.5', 1), P('M12 17.5h.01', 2)],
  info: [<circle key={0} cx="12" cy="12" r="9" />, P('M12 11v5', 1), P('M12 8h.01', 2)],
  flag: [P('M5 21V4', 0), P('M5 4.5c4.5-2.3 6.5 2 11 0V13c-4.5 2.3-6.5-2-11 0', 1)],
  play: [P('M7 4.8v14.4L19 12 7 4.8z', 0)],
  shield: [P('m12 2.5 8 3V11c0 5-3.4 8.6-8 10.5C7.4 19.6 4 16 4 11V5.5l8-3z', 0), P('m8.8 11.6 2.3 2.3 4.2-4.6', 1)],
  package: [
    P('m21 8-9-5-9 5v8l9 5 9-5V8z', 0),
    P('M3.3 8.1 12 13l8.7-4.9', 1),
    P('M12 13v9', 2),
    P('m7.5 5.5 9 5', 3),
  ],
  send: [P('m21.5 2.5-10 10', 0), P('M21.5 2.5 15 21l-3.5-8.5L3 9l18.5-6.5z', 1)],
  keyboard: [<rect key={0} x="2.5" y="6" width="19" height="12" rx="2.5" />, P('M6.5 10h.01M10.2 10h.01M13.9 10h.01M17.6 10h.01M7.5 14h9', 1)],
}

export function Icon({ name, size = 18, strokeWidth = 2, className }) {
  const parts = ICONS[name] || ICONS.info
  return (
    <svg
      className={className ? `ic ${className}` : 'ic'}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {parts}
    </svg>
  )
}
