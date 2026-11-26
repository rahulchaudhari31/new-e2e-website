import { palette } from './palette'

export function StationTestLaunch({ active = false }) {
  const stroke = active ? palette.accent : palette.paper

  return (
    <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-26" y="-12" width="52" height="36" rx="5" />
      <path d="M-26 0h52" opacity="0.45" />
      <path d="M0-12v-12m-8 6h16" />
      <rect x="-20" y="6" width="12" height="12" rx="2" opacity="0.45" />
      <rect x="8" y="6" width="12" height="12" rx="2" opacity="0.45" />
      <path d="m-8 4 6 6 14-16" stroke={palette.teal} strokeWidth="3" />
    </g>
  )
}

export default StationTestLaunch
