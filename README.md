# Praianos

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

## Como cadastrar um produto

1. Crie um arquivo `.md` na pasta do esporte, em `src/content/produtos/<esporte>/`.
   O nome do arquivo vira o endereço da página (use letras minúsculas e hífens).
2. Copie o modelo abaixo e preencha:

```markdown
---
nome: "Prancha de Surf Funboard 7'2\""
esporte: surf            # um dos esportes de src/data/esportes.ts
categoria: "Pranchas"
preco: 1890              # em reais, só número (use ponto para centavos: 19.9)
resumo: "Frase curta que aparece no Google (até 160 caracteres)."
destaque: true           # aparece na página inicial
disponivel: true         # false mostra "Indisponível no momento"
fotos:                   # opcional; coloque as fotos em src/assets/produtos/
  - ../../../assets/produtos/funboard.jpg
caracteristicas:
  - "Tamanho 7'2\""
---

Texto livre com a descrição do produto.
```

3. Rode `npm run build`. Se algum campo estiver faltando ou errado, o build mostra qual e
   o site não é publicado com erro.

Os preços foram estimados a partir de lojas concorrentes em dez/2026 (a fonte de cada um está comentada ao lado do campo `preco`; os marcados ESTIMADO não tinham referência). 16 produtos são modelos reais (com `marca`) usados como referência de preço; 8 seguem genéricos com preço estimado. Cada produto tem 4 imagens (`fotos`, a primeira é a capa): ilustrações geradas para o projeto em `src/assets/produtos/`, sem direitos de terceiros.

## Dados da loja

Nome, slogan e WhatsApp ficam em `src/config/loja.ts`. Use o número da loja, nunca um pessoal.
