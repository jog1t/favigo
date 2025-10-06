import type { FaviconOptions } from 'favicons'

export interface BorderVariant {
  type: 'border'
  color: string
  width: number
}

export interface OverlayVariant {
  type: 'overlay'
  color: string
  opacity: number
  position?: 'corner' | 'center' | 'bottom-right' | 'top-left' | 'top-right' | 'bottom-left'
}

export interface TextVariant {
  type: 'text'
  text: string
  color: string
  fontSize: number
  position?: 'corner' | 'center' | 'bottom-right' | 'top-left' | 'top-right' | 'bottom-left'
  fontFamily?: string
}

export interface TintVariant {
  type: 'tint'
  color: string
  opacity: number
}

export interface BadgeVariant {
  type: 'badge'
  text: string
  backgroundColor: string
  textColor: string
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
  size?: 'small' | 'medium' | 'large'
}

export type ImageVariant = BorderVariant | OverlayVariant | TextVariant | TintVariant | BadgeVariant

export interface FaviconsOptions {
  source: string
  variant?: ImageVariant
  configuration?: FaviconOptions
}
