import sharp from 'sharp'
import type {
  BadgeVariant,
  BorderVariant,
  ImageVariant,
  OverlayVariant,
  TextVariant,
  TintVariant,
} from './types'

export async function processImageVariant(
  sourceBuffer: Buffer,
  variant: ImageVariant
): Promise<Buffer> {
  const image = sharp(sourceBuffer)
  const metadata = await image.metadata()
  const { width = 512, height = 512 } = metadata

  switch (variant.type) {
    case 'border':
      return processBorderVariant(image, variant, width, height)
    case 'overlay':
      return processOverlayVariant(image, variant, width, height)
    case 'text':
      return processTextVariant(image, variant, width, height)
    case 'tint':
      return processTintVariant(image, variant)
    case 'badge':
      return processBadgeVariant(image, variant, width, height)
    default:
      return sourceBuffer
  }
}

async function processBorderVariant(
  image: sharp.Sharp,
  variant: BorderVariant,
  width: number,
  height: number
): Promise<Buffer> {
  const borderWidth = Math.max(1, Math.floor(width * (variant.width / 100)))

  const borderSvg = `
    <svg width="${width}" height="${height}">
      <rect x="0" y="0" width="${width}" height="${height}"
            fill="none" stroke="${variant.color}" stroke-width="${borderWidth * 2}" />
    </svg>
  `

  const borderBuffer = Buffer.from(borderSvg)

  return image
    .composite([{ input: borderBuffer, blend: 'over' }])
    .png()
    .toBuffer()
}

async function processOverlayVariant(
  image: sharp.Sharp,
  variant: OverlayVariant,
  width: number,
  height: number
): Promise<Buffer> {
  const overlaySize = Math.floor(Math.min(width, height) * 0.3)
  let x = 0,
    y = 0

  switch (variant.position) {
    case 'top-left':
      x = Math.floor(width * 0.05)
      y = Math.floor(height * 0.05)
      break
    case 'top-right':
      x = width - overlaySize - Math.floor(width * 0.05)
      y = Math.floor(height * 0.05)
      break
    case 'bottom-left':
      x = Math.floor(width * 0.05)
      y = height - overlaySize - Math.floor(height * 0.05)
      break
    case 'bottom-right':
    case 'corner':
    default:
      x = width - overlaySize - Math.floor(width * 0.05)
      y = height - overlaySize - Math.floor(height * 0.05)
      break
    case 'center':
      x = Math.floor((width - overlaySize) / 2)
      y = Math.floor((height - overlaySize) / 2)
      break
  }

  const overlaySvg = `
    <svg width="${overlaySize}" height="${overlaySize}">
      <circle cx="${overlaySize / 2}" cy="${overlaySize / 2}" r="${overlaySize / 2}"
              fill="${variant.color}" opacity="${variant.opacity}" />
    </svg>
  `

  const overlayBuffer = Buffer.from(overlaySvg)

  return image
    .composite([{ input: overlayBuffer, left: x, top: y, blend: 'over' }])
    .png()
    .toBuffer()
}

async function processTextVariant(
  image: sharp.Sharp,
  variant: TextVariant,
  width: number,
  height: number
): Promise<Buffer> {
  const fontSize = Math.floor(Math.min(width, height) * (variant.fontSize / 100))
  let x = 0,
    y = 0
  let anchor = 'start'

  switch (variant.position) {
    case 'top-left':
      x = Math.floor(width * 0.05)
      y = Math.floor(height * 0.15)
      anchor = 'start'
      break
    case 'top-right':
      x = width - Math.floor(width * 0.05)
      y = Math.floor(height * 0.15)
      anchor = 'end'
      break
    case 'bottom-left':
      x = Math.floor(width * 0.05)
      y = height - Math.floor(height * 0.05)
      anchor = 'start'
      break
    case 'bottom-right':
    case 'corner':
    default:
      x = width - Math.floor(width * 0.05)
      y = height - Math.floor(height * 0.05)
      anchor = 'end'
      break
    case 'center':
      x = Math.floor(width / 2)
      y = Math.floor(height / 2) + Math.floor(fontSize / 3)
      anchor = 'middle'
      break
  }

  const textSvg = `
    <svg width="${width}" height="${height}">
      <text x="${x}" y="${y}" font-family="${variant.fontFamily || 'Arial, sans-serif'}"
            font-size="${fontSize}" font-weight="bold" fill="${variant.color}"
            text-anchor="${anchor}">${variant.text}</text>
    </svg>
  `

  const textBuffer = Buffer.from(textSvg)

  return image
    .composite([{ input: textBuffer, blend: 'over' }])
    .png()
    .toBuffer()
}

async function processTintVariant(image: sharp.Sharp, variant: TintVariant): Promise<Buffer> {
  const metadata = await image.metadata()
  const { width = 512, height = 512 } = metadata

  const tintSvg = `
    <svg width="${width}" height="${height}">
      <rect width="${width}" height="${height}" fill="${variant.color}" opacity="${variant.opacity}" />
    </svg>
  `

  const tintBuffer = Buffer.from(tintSvg)

  return image
    .composite([{ input: tintBuffer, blend: 'multiply' }])
    .png()
    .toBuffer()
}

async function processBadgeVariant(
  image: sharp.Sharp,
  variant: BadgeVariant,
  width: number,
  height: number
): Promise<Buffer> {
  const sizeMultipliers = { small: 0.2, medium: 0.3, large: 0.4 }
  const size = sizeMultipliers[variant.size || 'medium']
  const badgeSize = Math.floor(Math.min(width, height) * size)
  const fontSize = Math.floor(badgeSize * 0.4)

  let x = 0,
    y = 0

  switch (variant.position) {
    case 'top-left':
      x = Math.floor(width * 0.05)
      y = Math.floor(height * 0.05)
      break
    case 'top-right':
    default:
      x = width - badgeSize - Math.floor(width * 0.05)
      y = Math.floor(height * 0.05)
      break
    case 'bottom-left':
      x = Math.floor(width * 0.05)
      y = height - badgeSize - Math.floor(height * 0.05)
      break
    case 'bottom-right':
      x = width - badgeSize - Math.floor(width * 0.05)
      y = height - badgeSize - Math.floor(height * 0.05)
      break
  }

  const badgeSvg = `
    <svg width="${badgeSize}" height="${badgeSize}">
      <circle cx="${badgeSize / 2}" cy="${badgeSize / 2}" r="${badgeSize / 2}"
              fill="${variant.backgroundColor}" />
      <text x="${badgeSize / 2}" y="${badgeSize / 2 + fontSize / 3}"
            font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="bold"
            fill="${variant.textColor}" text-anchor="middle">${variant.text}</text>
    </svg>
  `

  const badgeBuffer = Buffer.from(badgeSvg)

  return image
    .composite([{ input: badgeBuffer, left: x, top: y, blend: 'over' }])
    .png()
    .toBuffer()
}
