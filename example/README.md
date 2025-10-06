# Favicon Plugin Example

This example demonstrates the `unplugin-favicons` plugin with different image variants for various environments.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the main plugin first:**
   ```bash
   cd ..
   npm install
   npm run build
   cd example
   ```

3. **Test different variants:**
   ```bash
   # Production (no variant)
   npm run build

   # Staging (yellow border)
   npm run build:staging

   # Development (red DEV badge)
   npm run build:development

   # Testing (purple tint)
   npm run build:testing
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

## What to Expect

Each build command will:
1. Apply the specified variant to the source logo
2. Generate all favicon formats and sizes
3. Output files to `dist-{mode}/public/` directory
4. Show console output with variant information

## Generated Files

Check the `public/` folder in each build directory to see:
- `favicon.ico`
- `favicon-16x16.png`
- `favicon-32x32.png`
- `apple-touch-icon.png`
- `android-chrome-192x192.png`
- `android-chrome-512x512.png`
- And many more...

## Variants Demonstrated

### Production
- **Command:** `npm run build`
- **Variant:** None (original logo)
- **Output:** `dist-production/`

### Staging
- **Command:** `npm run build:staging`
- **Variant:** Yellow border (8% width)
- **Output:** `dist-staging/`

### Development
- **Command:** `npm run build:development`
- **Variant:** Red "DEV" badge (bottom-right, large size)
- **Output:** `dist-development/`

### Testing
- **Command:** `npm run build:testing`
- **Variant:** Purple tint (40% opacity)
- **Output:** `dist-testing/`

## Vite Configuration

The `vite.config.js` shows how to:
- Configure variants based on build mode
- Use the plugin with different bundler modes
- Output builds to separate directories

```javascript
import favicons from 'unplugin-favicons/vite'

export default defineConfig(({ mode }) => ({
  plugins: [
    favicons({
      source: './src/assets/logo.svg',
      outputPath: 'public',
      variant: getVariantForMode(mode)
    })
  ]
}))
```

## Visual Comparison

After running all build commands, compare the favicons:

1. Open each `dist-*/public/favicon-32x32.png` in an image viewer
2. Notice the visual differences:
   - Production: Clean original logo
   - Staging: Yellow border around the logo
   - Development: Red badge with "DEV" text
   - Testing: Purple tinted version

## Browser Testing

1. Build any variant: `npm run build:staging`
2. Serve the built files: `npx serve dist-staging`
3. Open in browser and check the favicon in the browser tab
4. Compare with other variants

## Plugin Features Demonstrated

- ✅ **Source image processing** (SVG input)
- ✅ **Multiple variant types** (border, badge, tint)
- ✅ **Environment-based configuration**
- ✅ **Automatic favicon generation**
- ✅ **Multiple output formats**
- ✅ **Build integration**

## Troubleshooting

If you see errors:

1. **Plugin not found:** Make sure to build the main plugin first
2. **Sharp errors:** The plugin uses Sharp for image processing (should install automatically)
3. **File not found:** Check that `src/assets/logo.svg` exists
4. **Build fails:** Ensure Node.js version supports ES modules

## Next Steps

Try customizing the variants in `vite.config.js`:
- Change colors, sizes, positions
- Add text variants with custom messages
- Experiment with overlay positions
- Create your own source logo