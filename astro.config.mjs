import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const local = (name, cssVariable, weight, file) => ({
  provider: fontProviders.local(),
  name,
  cssVariable,
  fallbacks: ['sans-serif'],
  options: { variants: [{ weight, style: 'normal', src: [`./src/assets/fonts/${file}.woff2`] }] },
});

export default defineConfig({
  site: 'https://www.dennisdt.com',
  trailingSlash: 'never',
  // The default ('jsx') joins words across line breaks.
  compressHTML: true,
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [sitemap()],
  fonts: [
    local('Hubot Sans', '--font-display', 560, 'hubot'),
    local('Mona Sans', '--font-text', '400 700', 'mona'),
  ],
});
