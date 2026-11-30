import type { ButtonHTMLAttributes } from 'react'
import './ControlButton.css'

interface ControlButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `aria-label` is required: these buttons only contain an icon or arrow. */
  'aria-label': string
  primary?: boolean
}

/** Square 40px icon button used for carousel and player controls. */
export function ControlButton({ primary = false, className = '', type = 'button', ...rest }: ControlButtonProps) {
  return <button type={type} className={`ctl ${primary ? 'ctl--primary' : ''} ${className}`} {...rest} />
}
