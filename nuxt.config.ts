// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    // '@nuxtjs/stylelint-module',
    '@vite-pwa/nuxt',
    '@nuxt/fonts',
    'nuxt-llms',
  ],
  devtools: {
    enabled: true,
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'nl',
      },
      meta: [
        {
          'key': 'origin-trial-chrome',
          'http-equiv': 'origin-trial',
          'content': 'Ak+TS67+3gCjS53w0+eQiqv5bzpwqYyG35UpY+t59WbHpQbUpK2WsiHDgRNwaNMWb6YBhwPeQSUYEC3lsJPojwoAAABZeyJvcmlnaW4iOiJodHRwczovL3JlY2VwdGVuLm1pY2hpZWxrb25pbmcubmw6NDQzIiwiZmVhdHVyZSI6IldlYk1DUCIsImV4cGlyeSI6MTgwNjM2NDgwMH0=',
        },
        {
          'key': 'origin-trial-edge',
          'http-equiv': 'origin-trial',
          'content': 'A1Dtu3aivHHEzutiftpNCctZoAMDw5HhDb/TppPyGEeFae0+SDdWPB58igKmmvHloMyjuMYuJesaurrKb4q8Ji8AAABZeyJvcmlnaW4iOiJodHRwczovL3JlY2VwdGVuLm1pY2hpZWxrb25pbmcubmw6NDQzIiwiZmVhdHVyZSI6IldlYk1DUCIsImV4cGlyeSI6MTgwMDA0NjAxMn0=',
        },
      ],
    },
  },
  css: ['~/assets/css/base.css'],
  content: {
    experimental: {
      sqliteConnector: 'native',
    },
  },
  experimental: {
    webmcp: true,
    staticRoutes: true,
  },
  compatibilityDate: '2025-07-15',
  vite: {
    optimizeDeps: {
      include: ['@m11g/library'],
    },
  },
  typescript: {
    typeCheck: true,
    tsConfig: {
      compilerOptions: {
        types: ['webmcp-types'],
      },
    },
  },
  postcss: {
    plugins: {
      'postcss-custom-media-generator': {
        xs: 480,
        sm: 640,
        md: 768,
        lg: 1024,
        xlg: 1240,
      },
      'postcss-mixins': {
        mixinsDir: './app/assets/css/mixins/',
      },
      'postcss-preset-env': {
        stage: false,
        features: {
          'nesting-rules': false,
          'custom-media-queries': true,
          'media-query-ranges': true,
        },
      },
      'cssnano': {},
    },
  },
  eslint: {
    config: {
      stylistic: true,
    },
  },
  fonts: {
    defaults: {
      subsets: ['latin-ext', 'latin'],
    },
    families: [
      {
        weights: [400, 700],
        styles: ['normal'],
        name: 'Sora',
        provider: 'google',
        global: true,
      },
      {
        weights: [500],
        styles: ['normal'],
        name: 'Domine',
        provider: 'google',
        global: true,
      },
    ],
  },
  llms: {
    domain: 'https://recepten.michielkoning.nl/',
    title: 'Recepten',
    description: 'Mijn recepten',
    sections: [
      {
        title: 'Recipes',
        description: 'Recipes',
        contentCollection: 'recipes',
      },
    ],
  },
  pwa: {
    base: '/',
    client: {},
    strategies: 'generateSW',
    registerWebManifestInRouteRules: true,
    registerType: 'autoUpdate',
    experimental: {
      enableWorkboxPayloadQueryParams: true,
    },
    workbox: {
      globPatterns: [
        '**/*.{js,css,woff2,wasm,html}',
        '__nuxt_content/**/*.txt',
      ],
    },
    manifest: {
      id: 'recepten',
      categories: ['food'],
      lang: 'nl',
      name: 'Recepten',
      orientation: 'portrait-primary',
      short_name: 'Recepten',
      edge_side_panel: {},
      dir: 'ltr',
      // display_override
    },
  },
})
