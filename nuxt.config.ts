import tailwindcss from "@tailwindcss/vite";
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  app: {
    baseURL: "/maz-interview-task/",
    head: {
      link: [
        {
          rel: "icon",
          type: "image/x-icon",
          href: "/maz-interview-task/favicon.ico",
        },
      ],
    },
  },

  css: ["./app/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    public: {
      apiBase: "https://fakestoreapi.com",
    },
  },

  modules: ["@nuxt/image"],

  routeRules: {
    "/Products/**": { prerender: false },
  },

  nitro: {
    preset: "github-pages",

    prerender: {
      failOnError: false,
    },
  },
});
