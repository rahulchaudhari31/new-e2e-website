import { palette } from './palette'

export function StorefrontScene({ liveRef, customerRefs = [], label = 'LIVE' }) {
  const customers = [
    { x: 8, y: 112 },
    { x: 42, y: 126 },
    { x: 76, y: 104 },
    { x: 110, y: 124 },
  ]

  return (
    <g fill="none" stroke={palette.paper} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-116" y="-44" width="232" height="158" rx="2" fill={palette.ink} />
      <path d="M-128-76h256l-14 32h-228Z" fill={palette.accent} stroke="none" />
      <path d="M-128-76h256l-14 32h-228Z" />
      <path d="M-96-76l-4 32M-48-76l-2 32M0-76v32M48-76l2 32M96-76l4 32" opacity="0.4" />

      <path d="M-104 18h208M-104 74h208" opacity="0.35" />
      <path d="M-88 18v56M88 18v56" opacity="0.2" />

      <rect x="-78" y="-16" width="78" height="54" rx="4" fill={palette.ink} stroke={palette.teal} />
      <path d="M-68-6h22m-22 10h44M-68 14h30" stroke={palette.paper} opacity="0.65" />
      <path d="M-88 40h98l-10 10h-78Z" fill={palette.teal} stroke="none" opacity="0.8" />
      <path d="M-88 40h98l-10 10h-78Z" />

      <rect x="40" y="-8" width="38" height="64" rx="7" fill={palette.ink} stroke={palette.teal} />
      <path d="M50 4h18M50 14h18M50 24h10" stroke={palette.paper} opacity="0.6" />
      <path d="M55 50h8" stroke={palette.accent} />

      <g ref={liveRef} opacity="0.25">
        <rect x="60" y="-64" width="58" height="28" rx="2" fill={palette.paper} stroke="none" />
        <text
          x="89"
          y="-45"
          textAnchor="middle"
          fill={palette.ink}
          stroke="none"
          fontFamily="Space Grotesk, sans-serif"
          fontSize="14"
          fontWeight="700"
          letterSpacing="2"
        >
          {label}
        </text>
      </g>

      {customers.map((customer, index) => (
        <g
          key={index}
          ref={(node) => {
            if (customerRefs?.current) customerRefs.current[index] = node
          }}
          opacity="0.2"
        >
          <circle cx={customer.x} cy={customer.y - 18} r="5" fill={palette.paper} stroke="none" />
          <path d={`M${customer.x - 6} ${customer.y + 10}v-18a6 6 0 0 1 12 0v18`} />
          <path d={`M${customer.x - 5} ${customer.y + 10}l-3 12M${customer.x + 5} ${customer.y + 10}l3 12`} />
        </g>
      ))}
    </g>
  )
}

export default StorefrontScene
