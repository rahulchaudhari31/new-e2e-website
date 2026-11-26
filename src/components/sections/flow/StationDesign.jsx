import { palette } from './palette'

export function StationDesign({ active = false }) {
  const stroke = active ? palette.accent : palette.paper

  return (
    <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-28" y="-24" width="56" height="48" rx="8" />
      <path d="M-28-8h56M-10-24v48" opacity="0.6" />
      <rect x="-21" y="-17" width="4" height="4" rx="1" fill={palette.accent} stroke="none" />
      <rect x="-14" y="-17" width="4" height="4" rx="1" fill={palette.teal} stroke="none" />
      <path d="M-21 3h4m4 0h12" stroke={palette.teal} />
      <path d="M5 3h13M-21 11h18" opacity="0.45" />
    </g>
  )
}

export default StationDesign
