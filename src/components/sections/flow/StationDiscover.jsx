import { palette } from './palette'

export function StationDiscover({ active = false }) {
  const stroke = active ? palette.accent : palette.paper

  return (
    <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="-4" cy="8" rx="24" ry="18" opacity="0.9" />
      <path d="M-20 4c4-12 12-18 20-18s16 6 20 18" opacity="0.45" />
      <circle cx="10" cy="-4" r="13" />
      <path d="M20 6 32 18" />
      <path d="M-28 28H28" opacity="0.35" />
      <path d="M4-12 8-8" stroke={palette.teal} />
    </g>
  )
}

export default StationDiscover
