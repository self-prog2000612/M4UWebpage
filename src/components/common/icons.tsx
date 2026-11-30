import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Icon({ size = 16, children, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      {children}
    </svg>
  )
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const WhatsAppIcon = (p: IconProps) => (
  <Icon {...stroke} strokeWidth={1.9} {...p}>
    <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5z" />
  </Icon>
)

export const SunIcon = (p: IconProps) => (
  <Icon {...stroke} strokeWidth={2} size={17} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Icon>
)

export const MoonIcon = (p: IconProps) => (
  <Icon {...stroke} strokeWidth={2} size={17} {...p}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </Icon>
)

export const ResetIcon = (p: IconProps) => (
  <Icon {...stroke} strokeWidth={2} {...p}>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
  </Icon>
)

export const StepBackIcon = (p: IconProps) => (
  <Icon fill="currentColor" {...p}>
    <path d="M18 5v14L9 12z" />
    <rect x="5" y="5" width="2.5" height="14" />
  </Icon>
)

export const StepForwardIcon = (p: IconProps) => (
  <Icon fill="currentColor" {...p}>
    <path d="M6 5v14l9-7z" />
    <rect x="16.5" y="5" width="2.5" height="14" />
  </Icon>
)

export const PlayIcon = (p: IconProps) => (
  <Icon fill="currentColor" {...p}>
    <path d="M7 5v14l12-7z" />
  </Icon>
)

export const PauseIcon = (p: IconProps) => (
  <Icon fill="currentColor" {...p}>
    <rect x="6" y="5" width="4" height="14" />
    <rect x="14" y="5" width="4" height="14" />
  </Icon>
)
