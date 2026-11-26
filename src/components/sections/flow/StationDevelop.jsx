import { palette } from './palette'

export function StationDevelop({ active = false }) {
  const stroke = active ? palette.accent : palette.paper

  return (
    <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m-14-22-14 22 14 22" />
      <path d="m14-22 14 22-14 22" />
      <path d="M5-24-5 24" stroke={palette.teal} />
      <rect x="-12" y="-12" width="24" height="24" rx="5" opacity="0.35" />
      <path d="M-6 0h12" opacity="0.7" />
    </g>
  )
}

export default StationDevelop
