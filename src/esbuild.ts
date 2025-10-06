import { createEsbuildPlugin } from 'unplugin'
import { factory } from './index'

export default createEsbuildPlugin(factory)
