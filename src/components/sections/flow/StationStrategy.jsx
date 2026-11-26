import { palette } from './palette'

export function StationStrategy({ active = false }) {
  const stroke = active ? palette.accent : palette.paper

  return (
    <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0-26c14 0 24 12 24 27 0 15-11 25-24 25S-24 16-24 1c0-15 10-27 24-27Z" />
      <path d="m-8-21 7 10-9 8 10 10-5 12" stroke={palette.teal} />
      <path d="M-32 26h64" opacity="0.35" />
      <path d="M-24 14h12m4 0h12m4 0h12" opacity="0.55" />
      <circle cx="-18" cy="14" r="3" fill={palette.accent} stroke="none" />
      <circle cx="2" cy="14" r="3" fill={palette.teal} stroke="none" />
      <circle cx="22" cy="14" r="3" fill={palette.accent} stroke="none" />
    </g>
  )
}

export default StationStrategy
