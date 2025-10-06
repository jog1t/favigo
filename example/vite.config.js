import favicons from 'unplugin-favicons/vite'
import { defineConfig } from 'vite'

const getVariantForMode = (mode) => {
  switch (mode) {
    case 'staging':
      return {
        type: 'border',
        color: '#fbbf24',
        width: 8,
      }
    case 'development':
      return {
        type: 'badge',
        text: 'DEV',
        backgroundColor: '#ef4444',
        textColor: '#ffffff',
        position: 'bottom-right',
        size: 'large',
      }
    case 'testing':
      return {
        type: 'tint',
        color: '#8b5cf6',
        opacity: 0.4,
      }
    default:
      return undefined // Production - no variant
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [
    favicons({
      source: './src/assets/logo.svg',
      outputPath: 'public',
      variant: getVariantForMode(mode),
    }),
  ],
  build: {
    outDir: `dist-${mode || 'production'}`,
  },
}))
