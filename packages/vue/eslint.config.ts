import { defineConfig } from 'eslint/config'

import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import oxlint from 'eslint-plugin-oxlint'

export default defineConfig([
  {
    files: ['**/*.{js,ts}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },
  ...oxlint.buildFromOxlintConfigFile('./.oxlintrc.json'),
])
