// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.scss"],
  typescript: {
    strict: true,
    typeCheck: true,
    shim: true, // Включаем shims для лучшей совместимости
  },
  nitro: {
    typescript: {
      tsConfig: {
        compilerOptions: {
          skipLibCheck: true,
          lib: ["ESNext", "DOM", "DOM.Iterable"],
          types: ["node"],
        },
      },
    },
  },
  runtimeConfig: {
    public: {
      apiProductCard: "https://test-task-api.tapir.ws/",
    },
  },
});
