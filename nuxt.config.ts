import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
      meta: [
        { property: 'og:site_name', content: 'MyUangGwe' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'theme-color', content: '#0a0a0a' },
      ],
    }
  },
  css: ['~/assets/css/main.css'],
  nitro: { preset: 'vercel' },
  runtimeConfig: {
    public: {
      appBaseUrl: process.env.PUBLIC_APP_BASE_URL,
      betterAuthAppUrl: process.env.BETTER_AUTH_APP_URL,
    },
    resendApiKey: process.env.RESEND_API_KEY,
    exchangeRateApiKey: process.env.EXCHANGE_RATE_API_KEY,
    betterAuthSecret: process.env.BETTER_AUTH_SECRET,
    upstashRedisRestUrl: process.env.UPSTASH_REDIS_REST_URL,
    upstashRedisRestToken: process.env.UPSTASH_REDIS_REST_TOKEN,
    databaseUrl: process.env.DATABASE_URL,
    databaseAuthToken: process.env.DATABASE_AUTH_TOKEN,
  },
  modules: [
    'shadcn-nuxt',
    '@nuxtjs/color-mode',
    '@nuxt/icon',
    '@nuxt/fonts',
    '@vueuse/nuxt',
    '@pinia/nuxt',
    'nuxt-graphql-server',
    '@nuxtjs/i18n',
    'motion-v/nuxt',
    'nuxt-security',
    '@nuxt/image',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    '@peterbud/nuxt-query',
  ],

  pinia: {
    storesDirs: ['./app/stores/**'],
  },

  nuxtQuery: {
    autoImports: ["useQuery", "useMutation"],
    devtools: true
  },

  graphqlServer: {
    url: '/api/graphql',
    codegen: {
      contextType: '~~/server/lib/graphql-context#Context',
    },
  },

  i18n: {
    locales: [
      { code: 'id', language: 'id-ID', currency: 'IDR', file: 'id.json' },
      { code: 'en', language: 'en-US', currency: 'USD', file: 'en.json' },
      { code: 'jp', language: 'ja-JP', currency: 'JPY', file: 'jp.json' },
      { code: 'my', language: 'ms-MY', currency: 'MYR', file: 'id.json' },
      { code: 'sg', language: 'en-SG', currency: 'SGD', file: 'en.json' },
    ],
    defaultLocale: 'en',
    langDir: 'locales',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_locale',
      redirectOn: 'root',
    },
  },

  image: {
    domains: [
      "awsimages.detik.net.id",
      "images.cnbcindonesia.com",
    ],
  },


  routeRules: {
    '/api/**': {
      security: {
        corsHandler: {
          origin: [
            'http://localhost:3000',
            'http://localhost:8081',
            process.env.PUBLIC_APP_BASE_URL,
            process.env.BETTER_AUTH_APP_URL,
          ].filter(Boolean) as string[],
          methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
          credentials: true,
        },
        headers: {
          contentSecurityPolicy: {
            "img-src": ["'self'", "data:", "https:"],
          },
        },
      },
    }
  },

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        '@apollo/client/core',
        '@vue/apollo-composable',
        '@vue/devtools-core',
        '@vue/devtools-kit',
        'better-auth/client/plugins',
        'better-auth/vue',
        'class-variance-authority',
        'clsx',
        'lucide-vue-next',
        'reka-ui',
        'tailwind-merge',
        'vue-sonner',
      ]
    }
  },
})
