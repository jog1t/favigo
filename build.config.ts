import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  entries: [
    'src/esbuild',
    'src/farm',
    'src/index',
    'src/rolldown',
    'src/rollup',
    'src/rspack',
    'src/vite',
    'src/webpack',
  ],
  declaration: true,
  failOnWarn: false,
  clean: true,
  rollup: {
    emitCJS: true,
  },
})
