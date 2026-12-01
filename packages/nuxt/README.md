# Vesper Nuxt Layer

This is Vesper for Nuxt.

## Introduction

```bash
pnpm i @vesperjs/nuxt @vesperjs/shared nuxtjs/i18n
```

```nuxt.config.ts
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  ...
  extends: ['@vesperjs/nuxt'],
  modules: ['@nuxtjs/i18n'],
  ...
})
```

## Locales

### JS/TS

https://github.com/asip/vesper/tree/main/packages/nuxt/src/i18n/locales

### JSON

https://github.com/asip/vesper/tree/main/packages/nuxt/src/i18n/locales/json

## App that use Vesper

<https://github.com/asip/easel-front>
