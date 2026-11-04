// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  app: {
    head: {
      title: "SmartRent - Property & Rental Management System",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Kantumruy+Pro:ital,wght@0,100..700;1,100..700&family=Plus+Jakarta+Sans:ital,wght@0,400..700;1,400..700&display=swap",
        },
      ],
    },
  },
  devServer: {
    host: "0.0.0.0"
  },

  // ADD THIS VITE CONFIGURATION BLOCK
  vite: {
    server: {
      allowedHosts: ['.trycloudflare.com'] // Alternatively, set to `true` to allow all hosts
    }
  },

  modules: ["@nuxtjs/tailwindcss", "@nuxtjs/i18n"],

  components: [
    {
      path: "~/components/ui",
      extensions: [".vue"],
      prefix: "",
    },
    {
      path: "~/components",
      extensions: [".vue"],
      prefix: "",
    },
  ],

  i18n: {
    langDir: "locales",
    strategy: "no_prefix",
    defaultLocale: "kh",
    locales: [
      { code: "kh", name: "ភាសាខ្មែរ", language: "km-KH", file: "kh.json" },
      { code: "en", name: "English", language: "en-US", file: "en.json" },
    ],
  },

  css: ["~/assets/css/main.css"],

  postcss: {
    plugins: {
      "postcss-nesting": {},
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  nitro: {
    preset:
      process.env.NITRO_PRESET ||
      (process.env.NODE_ENV === "production" ? "cloudflare-pages" : undefined),
  },

  runtimeConfig: {
    public: {},
  },

  typescript: {
    strict: true,
  },
});
