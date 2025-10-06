# Favigo

A universal favicon generator plugin for major bundlers (Vite, Webpack, Rollup, esbuild, Rspack, Farm, Rolldown) using unplugin and the favicons package.

**Package Name:** `favigo`
**Repository:** https://github.com/jog1t/favigo

---

## ⚠️ IMPORTANT: Maintaining CLAUDE.md

**FOR CLAUDE:** This file (CLAUDE.md) is your project memory and source of truth. You MUST update it whenever you make significant changes:

- **Architecture changes**: New modules, major refactors, dependency changes
- **Build/tooling changes**: New scripts, build configuration, linters, formatters, git hooks
- **CI/CD changes**: New workflows, deployment processes, automation
- **Feature additions**: New plugin capabilities, configuration options, APIs
- **Development workflow changes**: New commands, setup steps, testing procedures

**When to update:**
- After implementing any feature that changes how the project works
- After adding/removing/changing development tools
- After modifying build processes or CI/CD pipelines
- When adding new commands or scripts that future developers should know about

**Why this matters:**
This file helps you (future Claude instances) quickly understand the project without re-reading all source files. Keeping it updated ensures efficient and accurate assistance in future sessions.

---

## Project Structure

```
├── src/
│   ├── index.ts           # Main plugin implementation
│   ├── types.ts           # TypeScript type definitions
│   ├── image-processor.ts # Image variant processing logic
│   ├── vite.ts            # Vite-specific export
│   ├── webpack.ts         # Webpack-specific export
│   ├── rollup.ts          # Rollup-specific export
│   └── esbuild.ts         # esbuild-specific export
├── package.json           # Dependencies and build configuration
├── tsconfig.json          # TypeScript configuration
├── build.config.ts        # unbuild configuration
├── biome.json             # Biome configuration
└── lefthook.yml           # Git hooks configuration
```

## Key Dependencies

- **unplugin**: ^1.10.1 - Universal plugin system for bundlers
- **favicons**: ^7.2.0 - Favicon generation library
- **sharp**: ^0.33.2 - High-performance image processing for variants
- **unbuild**: ^2.0.0 - Build system for the plugin
- **typescript**: ^5.4.3 - TypeScript support

## Plugin Features

- **Simple Configuration**: Only requires a source image path
- **Universal Support**: Works with Vite, Webpack, Rollup, and esbuild
- **Image Variants**: Apply visual modifications for different environments
- **Customizable Output**: Configurable output directory and favicon options
- **TypeScript Support**: Full TypeScript types included
- **Auto-generation**: Generates all common favicon formats and sizes

## Usage Examples

### Vite
```javascript
import favicons from 'unplugin-favicons/vite'

export default {
  plugins: [
    favicons({
      source: './src/assets/logo.png',
      variant: {
        type: 'border',
        color: '#fbbf24',
        width: 8
      }
    })
  ]
}
```

### Webpack
```javascript
const favicons = require('unplugin-favicons/webpack')

module.exports = {
  plugins: [
    favicons({
      source: './src/assets/logo.png'
    })
  ]
}
```

### Rollup
```javascript
import favicons from 'unplugin-favicons/rollup'

export default {
  plugins: [
    favicons({
      source: './src/assets/logo.png'
    })
  ]
}
```

### esbuild
```javascript
import favicons from 'unplugin-favicons/esbuild'

require('esbuild').build({
  plugins: [
    favicons({
      source: './src/assets/logo.png'
    })
  ]
})
```

## Configuration Options

```typescript
interface FaviconsOptions {
  source: string           // Required: Path to source image
  outputPath?: string      // Optional: Output directory (default: 'public')
  variant?: ImageVariant   // Optional: Apply image modifications
  configuration?: any      // Optional: favicons package configuration
}
```

## Image Variants

Apply visual modifications to your favicon for different environments (staging, development, etc.):

### Border Variant
Add a colored border around the image:
```javascript
variant: {
  type: 'border',
  color: '#fbbf24',    // Border color
  width: 8             // Border width percentage (1-20)
}
```

### Overlay Variant
Add a colored circle overlay:
```javascript
variant: {
  type: 'overlay',
  color: '#ef4444',    // Overlay color
  opacity: 0.8,        // Opacity (0-1)
  position: 'corner'   // 'corner', 'center', 'top-left', 'top-right', 'bottom-left', 'bottom-right'
}
```

### Text Variant
Add text to the image:
```javascript
variant: {
  type: 'text',
  text: 'DEV',         // Text to display
  color: '#ffffff',    // Text color
  fontSize: 25,        // Font size percentage (10-50)
  position: 'corner',  // Position options same as overlay
  fontFamily: 'Arial'  // Optional: font family
}
```

### Tint Variant
Apply a color tint to the entire image:
```javascript
variant: {
  type: 'tint',
  color: '#3b82f6',    // Tint color
  opacity: 0.3         // Tint opacity (0-1)
}
```

### Badge Variant
Add a circular badge with text:
```javascript
variant: {
  type: 'badge',
  text: 'S',                    // Badge text
  backgroundColor: '#eab308',   // Badge background color
  textColor: '#ffffff',         // Badge text color
  position: 'top-right',        // Badge position
  size: 'medium'                // 'small', 'medium', 'large'
}
```

## Practical Examples

### Staging Environment
```javascript
favicons({
  source: './src/assets/logo.png',
  variant: {
    type: 'border',
    color: '#fbbf24',
    width: 6
  }
})
```

### Development Environment
```javascript
favicons({
  source: './src/assets/logo.png',
  variant: {
    type: 'badge',
    text: 'DEV',
    backgroundColor: '#ef4444',
    textColor: '#ffffff',
    position: 'bottom-right'
  }
})
```

### Testing Environment
```javascript
favicons({
  source: './src/assets/logo.png',
  variant: {
    type: 'tint',
    color: '#8b5cf6',
    opacity: 0.4
  }
})
```

## Build Commands

- `npm run build` - Build the plugin for distribution
- `npm run dev` - Development build with stubbing
- `npm run lint` - Run Biome linter and formatter checks
- `npm run lint:fix` - Run Biome and auto-fix issues
- `npm run format` - Format code with Biome
- `npm run typecheck` - Run TypeScript type checking

## CI/CD

### PR Preview Packages
The repository uses [pkg.pr.new](https://github.com/stackblitz-labs/pkg.pr.new) for automatic PR preview packages:
- Triggered on pull requests (opened, synchronize, reopened)
- Automatically builds and publishes preview packages
- Allows testing changes before merging
- Workflow: [.github/workflows/pr-preview.yml](.github/workflows/pr-preview.yml)

### npm Publishing
Automated publishing to npm with provenance:
- Triggered on GitHub releases
- Includes provenance attestation for supply chain security
- Runs full CI checks (typecheck, lint, build) before publishing
- Requires `NPM_TOKEN` secret in repository settings
- Workflow: [.github/workflows/publish.yml](.github/workflows/publish.yml)

**Setup Instructions:**
1. Create an npm access token with publish permissions
2. Add token as `NPM_TOKEN` secret in GitHub repository settings
3. Create a GitHub release to trigger publishing
4. Package will be published with provenance to npm registry

## Generated Files

The plugin generates:
- favicon.ico
- Various PNG sizes (16x16, 32x32, 48x48, etc.)
- Apple touch icons
- Android icons
- Windows tile icons
- Web app manifest
- Browser configuration files

## Implementation Notes

- Uses the `buildStart` hook to generate favicons during the build process
- Processes image variants using Sharp before favicon generation
- Reads the source image as a buffer and applies modifications if variant is specified
- Supports SVG-based overlays, text, and borders for crisp results
- Creates the output directory if it doesn't exist
- Writes all generated files to the specified output directory
- Provides console feedback on successful generation and variant application
- Handles errors gracefully with detailed error messages

## Image Processing Architecture

The plugin uses Sharp for high-performance image processing:
- **types.ts**: TypeScript definitions for all variant types
- **image-processor.ts**: Core image modification logic
- **SVG-based modifications**: Uses SVG compositing for scalable overlays and text
- **Percentage-based sizing**: All dimensions scale with source image size
- **Position calculations**: Smart positioning for overlays, text, and badges

## Plugin Architecture

Built using the unplugin framework which provides:
- Unified API across different bundlers
- Automatic bundler-specific adapters
- TypeScript support out of the box
- Consistent behavior across all supported bundlers

The main plugin logic is in `src/index.ts` with bundler-specific exports in separate files that simply re-export the appropriate bundler adapter from the main plugin.

## Code Quality Tools

### Biome
The project uses [Biome](https://biomejs.dev/) for linting and formatting:
- **Configuration**: [biome.json](biome.json)
- **Features**:
  - Fast, Rust-based linter and formatter
  - Single tool for linting and formatting
  - TypeScript-first design
  - Auto-fixes for common issues
- **Key Settings**:
  - Single quotes, minimal semicolons
  - 100 character line width
  - 2-space indentation
  - Disabled `noExplicitAny` rule for flexibility
  - Unused variables error with `_` prefix exception

### Lefthook
The project uses [Lefthook](https://github.com/evilmartians/lefthook) for Git hooks:
- **Configuration**: [lefthook.yml](lefthook.yml)
- **Pre-commit hooks**:
  - **Format**: Automatically formats staged files with Biome
  - **Typecheck**: Runs TypeScript type checking before commit
- **Setup**:
  - Hooks are automatically installed via the `prepare` script when running `npm install`
  - Manually install/reinstall hooks: `npx lefthook install`
  - Skip hooks if needed: `git commit --no-verify`