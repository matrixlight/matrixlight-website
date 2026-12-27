import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.matrixlight.com',
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko', 'en', 'ja', 'zh'],
    routing: { prefixDefaultLocale: false },
  },
});
