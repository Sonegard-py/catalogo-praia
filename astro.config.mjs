// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages publica em https://<usuario>.github.io/<repositorio>/
// Por isso "site" e "base" precisam bater com o nome do repositório (achado da revisão no GROMA.md).
export default defineConfig({
  site: 'https://sonegard-py.github.io',
  base: '/catalogo-praia',
  integrations: [sitemap({ filter: (pagina) => !pagina.includes('/404') })],
  // CSS pequeno vai direto no HTML: evita bloqueio de renderização (FPF/SEO-04).
  build: { inlineStylesheets: 'always' },
});
