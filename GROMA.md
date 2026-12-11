# GROMA — arquitetura da Praianos (catálogo de praia)

> A groma era o instrumento dos agrimensores romanos para traçar o terreno antes de construir.
> Este arquivo traça o sistema antes do código: cada decisão, por que foi tomada, o que se
> aceitou perder e quando rever. É a fonte da verdade da arquitetura. Código que contradiz
> este arquivo precisa de um ADR, não de um ajuste silencioso.

- **Status:** aprovado <!-- rascunho | em revisão | aprovado -->
- **Última revisão:** 2026-12-11 por Claude (entrevista com Ryan)
- **Versão:** 1

## 0. Em uma frase

Vitrine on-line de uma loja de produtos de praia focados em esportes (surf, vôlei, beach tennis, futevôlei...): o visitante navega por esporte, abre a página do produto e clica em "Tenho interesse" para falar com a loja pelo WhatsApp.

## 1. Pedido original e requisitos

- Pedido: "Quero criar um site genérico de catalogo para produtos de praia, principalmente ligados a esportes" / "Vitrine, e um site para uma loja só, como projeto de estudo."
- Usuários e volume esperado: visitantes anônimos; volume baixo (projeto de estudo). Uma loja só.
- Dados guardados (marque sensíveis): só dados dos produtos (nome, preço, fotos, esporte, descrição). Nenhum dado pessoal de visitante é guardado; o contato acontece no WhatsApp.
- O que fica FORA da primeira versão: carrinho, pagamento, estoque, login, painel administrativo, várias lojas, busca textual avançada.

## 2. Tokens da entrevista

```tokens
produto:site escala:prototipo dados:nenhum arquitetura:estatico codigo:framework ui:estatico frontend_fw:astro api:nenhuma db:arquivos auth:nenhuma nuvem:github-pages async:nenhum docs:readme-adr testes:basico ia:nenhuma obs:basico
```

## 3. Decisões

| ID | Decisão | Escolha (tipo mais adequado) | Por que aguenta crescer | Tradeoff aceito | Rever quando | Cartões |
|---|---|---|---|---|---|---|
| D0 | Tipo de produto | Site vitrine (catálogo sem venda) | Carrinho e pagamento podem entrar depois como plataforma pronta ou nova fase, sem jogar fora as páginas | Não vende direto; o fechamento é no WhatsApp | A loja quiser vender on-line | frontend, ux-design, product-design |
| D1 | Tamanho e criticidade | Protótipo / projeto de estudo, uma loja | Estrutura de arquivos limpa permite virar site real da loja | Testes e monitoramento mínimos | Virar o site oficial de uma loja de verdade | system-design |
| D2 | Design do sistema | Site estático gerado em build (sem servidor) | Páginas prontas aguentam qualquer pico; servidor pode ser acrescentado só onde precisar | Nada é dinâmico sem serviço externo | Precisar de painel, busca ou dados em tempo real | system-design |
| D3 | Padrões de código | Padrão do Astro: componentes + content collections com esquema validado | Esquema dos produtos pega erro de cadastro no build; componentes reaproveitados em todas as páginas | Sem camada de domínio separada (não precisa) | Entrar lógica de negócio (preço, estoque, frete) | software-design-architecture |
| D4 | Interface | Estática, gerada pelo Astro, responsiva (celular primeiro) | Ilhas interativas (filtros, busca) entram só onde forem úteis | Interatividade limitada no começo | Precisar de filtros complexos ou área logada | frontend, html, css, ux-design, seo, frontend-performance-best-practices |
| D5 | Como as partes conversam | Não se aplica: sem API; contato por link do WhatsApp (wa.me) | Uma API pode ser criada depois sem mexer nas páginas | Não registra quem se interessou | Quiser guardar leads ou formulário | — |
| D6 | Dados e escala do banco | Sem banco: um arquivo Markdown/JSON por produto na pasta src/content | Dá para trocar por um CMS headless ou banco depois mantendo o mesmo esquema | Editar produto exige mexer em arquivo e publicar | Mais de ~200 produtos ou pessoa não técnica precisar editar | — |
| D7 | Login e permissões | Não se aplica: site público, nada a proteger | — | Sem área do cliente | Entrar painel ou área logada | devsecops |
| D8 | Onde roda (nuvem) | GitHub Pages, publicado por GitHub Actions a cada push na main | Trocar para Cloudflare Pages/Netlify é só mudar o deploy | Sem funções de servidor; limites do plano grátis | Precisar de servidor, domínio com regras especiais ou muito tráfego | git-github |
| D9 | Trabalho em segundo plano | Não se aplica: nada roda fora da hora do build | — | — | Entrar e-mail, importação ou IA | — |
| D10 | Documentação | README (como rodar e como cadastrar produto) + este GROMA.md + ADRs | Quem entrar no projeto entende o porquê | Pouca doc além disso | Mais pessoas trabalharem no site | technical-writer |
| D11 | Testes | Básico: checagem de tipos, validação do esquema dos produtos, build no CI, checagem de links e acessibilidade básica | CI já existe; testes ponta a ponta podem ser somados | Sem testes de interface automatizados | Virar site de uma loja real | qa |
| D12 | Linguagem e stack | Astro + TypeScript + CSS puro (ou com variáveis); Node LTS só para o build | TypeScript ajuda a IA a errar menos | Mais uma ferramenta para aprender que HTML puro | — | frontend, vibe-coding |
| D13 | IA no produto | Não se aplica | — | — | Quiser descrição gerada ou busca por IA | — |
| D14 | Observabilidade | Básico: log do build no GitHub Actions e aviso de falha de deploy; analytics opcional sem cookies | — | Não sabe quantas pessoas visitam, a menos que ligue o analytics | Precisar medir resultados da loja | — |

## 4. Cartões ativos

```cartoes
system-design software-design-architecture technical-writer qa devsecops git-github code-review-best-practices vibe-coding frontend html css seo ux-design product-design frontend-performance-best-practices
```

## 5. Grafo da arquitetura

```grafo
Ryan -> Repositório GitHub : edita produtos e código (git push)
Repositório GitHub -> GitHub Actions : dispara build
GitHub Actions -> Astro build : valida produtos e gera páginas
Astro build -> GitHub Pages : publica HTML, CSS e imagens
Visitante -> GitHub Pages : HTTPS
Visitante -> WhatsApp da loja : botão Tenho interesse
```

<!-- grafo:inicio -->
**Componentes**

```mermaid
flowchart LR
  n0["Ryan"] -->|"edita produtos e código (git push)"| n1["Repositório GitHub"]
  n1["Repositório GitHub"] -->|"dispara build"| n2["GitHub Actions"]
  n2["GitHub Actions"] -->|"valida produtos e gera páginas"| n3["Astro build"]
  n3["Astro build"] -->|"publica HTML, CSS e imagens"| n4["GitHub Pages"]
  n5["Visitante"] -->|"HTTPS"| n4["GitHub Pages"]
  n5["Visitante"] -->|"botão Tenho interesse"| n6["WhatsApp da loja"]
```

**Cadeia de decisões**

```mermaid
flowchart TD
  D0["D0 · Tipo de produto<br/><b>Site vitrine (catálogo sem venda)</b>"]
  D0 -.-> c_frontend(["frontend"])
  D0 -.-> c_ux_design(["ux-design"])
  D0 -.-> c_product_design(["product-design"])
  D1["D1 · Tamanho e criticidade<br/><b>Protótipo / projeto de estudo, uma loja</b>"]
  D0 --> D1
  D1 -.-> c_system_design(["system-design"])
  D2["D2 · Design do sistema<br/><b>Site estático gerado em build (sem servidor)</b>"]
  D1 --> D2
  D2 -.-> c_system_design(["system-design"])
  D3["D3 · Padrões de código<br/><b>Padrão do Astro: componentes + content collections com esque</b>"]
  D2 --> D3
  D3 -.-> c_software_design_architecture(["software-design-architecture"])
  D4["D4 · Interface<br/><b>Estática, gerada pelo Astro, responsiva (celular primeiro)</b>"]
  D3 --> D4
  D4 -.-> c_frontend(["frontend"])
  D4 -.-> c_html(["html"])
  D4 -.-> c_css(["css"])
  D4 -.-> c_ux_design(["ux-design"])
  D4 -.-> c_seo(["seo"])
  D4 -.-> c_frontend_performance_best_practices(["frontend-performance-best-practices"])
  D6["D6 · Dados e escala do banco<br/><b>Sem banco: um arquivo Markdown/JSON por produto na pasta src</b>"]
  D4 --> D6
  D6 -.-> c__(["—"])
  D8["D8 · Onde roda (nuvem)<br/><b>GitHub Pages, publicado por GitHub Actions a cada push na ma</b>"]
  D6 --> D8
  D8 -.-> c_git_github(["git-github"])
  D10["D10 · Documentação<br/><b>README (como rodar e como cadastrar produto) + este GROMA.md</b>"]
  D8 --> D10
  D10 -.-> c_technical_writer(["technical-writer"])
  D11["D11 · Testes<br/><b>Básico: checagem de tipos, validação do esquema dos produtos</b>"]
  D10 --> D11
  D11 -.-> c_qa(["qa"])
  D12["D12 · Linguagem e stack<br/><b>Astro + TypeScript + CSS puro (ou com variáveis); Node LTS s</b>"]
  D11 --> D12
  D12 -.-> c_frontend(["frontend"])
  D12 -.-> c_vibe_coding(["vibe-coding"])
  D14["D14 · Observabilidade<br/><b>Básico: log do build no GitHub Actions e aviso de falha de d</b>"]
  D12 --> D14
  D14 -.-> c__(["—"])
```
<!-- grafo:fim -->

## 6. Roadmap de construção

1. **Fundação:** instalar Node LTS e Git, criar repositório, projeto Astro com TypeScript, GitHub Action de deploy publicando um "olá mundo" no GitHub Pages.
2. **Modelo de produto:** content collection `produtos` com esquema (nome, preço, esporte, fotos, descrição, destaque) e 5 produtos de exemplo; build falha se um produto estiver incompleto.
3. **Páginas:** home com destaques, lista por esporte, página de produto com botão do WhatsApp; layout responsivo testado no celular.
4. **Qualidade:** SEO (título, descrição, imagem de compartilhamento, sitemap), imagens otimizadas, checagem de links e acessibilidade no CI, README de como cadastrar produto.
5. **Opcional depois:** filtros interativos, domínio próprio, analytics sem cookies, CMS headless para edição sem código.

## 7. Como o sistema se comporta

- **Pico de acesso (10× o normal):** nada muda; são arquivos prontos servidos pela CDN do GitHub.
- **Um serviço externo cai (WhatsApp):** o site continua no ar; só o botão de contato fica sem resposta até o WhatsApp voltar.
- **O banco fica lento:** não existe banco; não se aplica.
- **Daqui a um ano, com 3× mais features:** produtos e páginas continuam iguais; filtros entram como ilhas interativas; venda on-line pede um ADR (plataforma pronta ou back-end novo).
- **Vazamento ou acesso indevido:** não há dado pessoal guardado; o risco é alguém com acesso ao repositório alterar o site, então só Ryan tem permissão de escrita e a main é protegida.
- **Deploy com bug:** o build falha antes de publicar quando o esquema quebra; se algo passar, `git revert` do commit publica a versão anterior.

## 8. Revisão da arquitetura

- [x] Toda decisão tem escolha, tradeoff e gatilho de revisão.
- [x] As decisões não se contradizem.
- [x] Nenhuma peça está lá sem necessidade.
- [x] Dados sensíveis identificados e com proteção correspondente.
- [x] Os cenários da seção 7 têm resposta plausível.
- [x] O CHECKLIST-ARQUITETURA.md foi gerado a partir dos cartões ativos.
- [x] `validar_groma.py GROMA.md` passa sem erros.

**Achados da revisão (Claude, 2026-12-11): aprovado com 3 cuidados**
- GitHub Pages em repositório de projeto publica em `usuario.github.io/nome-do-repo`: configurar `site` e `base` no astro.config, senão CSS e links quebram.
- Fotos pesam: otimizar com o componente de imagem do Astro e manter cada foto original abaixo de ~1 MB, para o repositório não inchar.
- O número de WhatsApp fica público no código: usar um número da loja, nunca pessoal, e guardá-lo num único arquivo de configuração.

## 9. Histórico de mudanças de arquitetura (ADRs)

| Nº | Data | Mudança | Motivo | Decisões afetadas |
|---|---|---|---|---|
| 001 | 2026-12-11 | Arquitetura inicial | Entrevista inicial | D0–D14 |
