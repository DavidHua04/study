import { defineConfig } from 'astro/config';

// 网址是 https://davidhua04.github.io/study/
export default defineConfig({
  site: 'https://davidhua04.github.io',
  base: '/study',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
