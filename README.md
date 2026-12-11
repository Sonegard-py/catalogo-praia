# Catálogo de Praia

Vitrine de produtos de praia focados em esportes, feita com [Astro](https://astro.build) e publicada no GitHub Pages.
As decisões de arquitetura estão em [GROMA.md](GROMA.md) e as boas práticas em [CHECKLIST-ARQUITETURA.md](CHECKLIST-ARQUITETURA.md).

## Como rodar no seu computador

Precisa de [Node.js](https://nodejs.org) 22 ou mais novo e do Git.

```bash
npm install      # instala as dependências (só na primeira vez)
npm run dev      # abre o site em http://localhost:4321/catalogo-praia
npm run build    # checa os tipos e gera o site final na pasta dist/
```

## Como publicar

Todo `git push` na branch `main` roda o GitHub Actions (`.github/workflows/deploy.yml`),
que checa, gera e publica o site em https://sonegard-py.github.io/catalogo-praia/.

Configuração única no GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Dados da loja

Nome, slogan e WhatsApp ficam em `src/config/loja.ts`. Use o número da loja, nunca um pessoal.
