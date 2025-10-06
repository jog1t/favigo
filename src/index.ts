import { type FaviconOptions, favicons } from 'favicons'
import { promises as fs } from 'fs'
import path from 'path'
import { createUnplugin, type UnpluginFactory } from 'unplugin'
import { processImageVariant } from './image-processor'
import type { FaviconsOptions } from './types'

export type { FaviconsOptions, ImageVariant } from './types'

export const factory: UnpluginFactory<FaviconsOptions> = (options) => {
  if (!options?.source) {
    throw new Error('unplugin-favicons: source path is required')
  }

  const { source, variant, configuration = {} } = options

  return {
    name: 'unplugin-favicons',
    buildStart: async function buildStart() {
      try {
        const sourcePath = path.resolve(source)

        this.addWatchFile(sourcePath)

        let sourceBuffer = await fs.readFile(sourcePath)

        if (variant) {
          console.log(`🎨 Applying variant: ${variant.type}`)
          sourceBuffer = await processImageVariant(sourceBuffer, variant)
        }

        const defaultConfig = {
          path: '/',
          appName: undefined,
          appShortName: undefined,
          appDescription: undefined,
          developerName: undefined,
          developerURL: undefined,
          dir: 'auto',
          lang: 'en-US',
          background: '#fff',
          theme_color: '#fff',
          appleStatusBarStyle: 'black-translucent',
          display: 'standalone',
          orientation: 'any',
          scope: '/',
          start_url: '/',
          version: '1.0',
          pixel_art: false,
          loadManifestWithCredentials: false,
          icons: {
            android: true,
            appleIcon: true,
            appleStartup: true,
            favicons: true,
            windows: true,
            yandex: true,
          },
        } satisfies FaviconOptions

        const config = { ...defaultConfig, ...configuration }

        const response = await favicons(sourceBuffer, config)

        for (const file of response.files) {
          this.emitFile({
            type: 'asset',
            fileName: file.name,
            source: file.contents,
          })
        }

        for (const image of response.images) {
          this.emitFile({
            type: 'asset',
            fileName: image.name,
            source: image.contents,
          })
        }
        console.log(`✅ Generated ${response.files.length + response.images.length} favicon files`)
      } catch (error) {
        console.error('❌ Failed to generate favicons:', error)
        throw error
      }
    },
  }
}

export const unplugin = /* #__PURE__*/ createUnplugin(factory)
export default unplugin
