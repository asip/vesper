import withNuxt from './.playground/.nuxt/eslint.config.mjs'

import oxlint from 'eslint-plugin-oxlint'

export default withNuxt([...oxlint.buildFromOxlintConfigFile('./.oxlintrc.json')])
