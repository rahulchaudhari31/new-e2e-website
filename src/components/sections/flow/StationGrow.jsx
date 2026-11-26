import { palette } from './palette'

export function StationGrow({ active = false }) {
  const stroke = active ? palette.accent : palette.paper

  return (
    <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-30 22h60M-30 22v-48" opacity="0.45" />
      <path d="m-22 14 14-12 12 6 20-24" stroke={palette.teal} strokeWidth="3" />
      <path d="M14-16h10v10" stroke={palette.teal} strokeWidth="3" />
      <circle cx="-22" cy="14" r="3" fill={palette.accent} stroke="none" />
      <circle cx="24" cy="-16" r="3" fill={palette.accent} stroke="none" />
    </g>
  )
}

export default StationGrow
