// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages publica em https://<usuario>.github.io/<repositorio>/
// Por isso "site" e "base" precisam bater com o nome do repositório (achado da revisão no GROMA.md).
export default defineConfig({
  site: 'https://sonegard-py.github.io',
  base: '/catalogo-praia',
});
