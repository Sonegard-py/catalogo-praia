# CHECKLIST DE ARQUITETURA

Requisitos permanentes deste projeto, gerados a partir das decisões do GROMA.md.
**Trate cada item aplicável como requisito de arquitetura em toda tarefa de código**:
antes de começar, identifique quais itens a tarefa toca; antes de terminar, confirme que
nenhum foi violado. Não é preciso reabrir os cartões da skill para isso.

- `[ ]` ainda não garantido no código · `[x]` garantido (e deve continuar assim)
- Itens que não se aplicam mais: mova para "Dispensados" com o motivo, nunca apague em silêncio.
- Para mudar o conjunto de itens, rode a skill arquiteto-roadmap (mudança de arquitetura).

## Índice: que seções olhar por tipo de tarefa

- **arquitetura** (decisões de desenho, módulos, integrações): `system-design`, `software-design-architecture`
- **documentacao** (README, ADRs): `technical-writer`
- **qualidade** (testes, revisão): `qa`, `code-review-best-practices`
- **seguranca** (login, dados pessoais, segredos): `devsecops`
- **fluxo** (git, trabalho com IA): `git-github`, `vibe-coding`
- **web** (telas, API, servidor): `frontend`, `seo`
- **linguagem** (linguagem escolhida): `html`, `css`
- **design** (interface e experiência): `ux-design`, `product-design`
- **boas-praticas** (desempenho, segurança de API, nuvem): `frontend-performance-best-practices`

## System Design (`system-design`)

- [ ] **SD-01** Desenhar o diagrama de componentes (o grafo do GROMA.md) e mantê-lo atualizado a cada mudança de arquitetura.
- [ ] **SD-02** Toda chamada a serviço externo tem timeout, retentativa com espera crescente e limite de tentativas.
- [ ] **SD-03** Operações que podem ser repetidas (pagamento, webhook, job) são idempotentes: rodar duas vezes não duplica efeito.
- [ ] **SD-04** Tarefas acima de ~2 s vão para fila, com status consultável pelo usuário.
- [ ] **SD-05** Existe endpoint de health check e o sistema degrada com elegância se uma dependência cair.
- [ ] **SD-06** Cada cache tem dono, tempo de expiração e regra de invalidação escrita.
- [ ] **SD-07** Estimativa simples de carga registrada (usuários, requisições/s no pico, tamanho dos dados em 1 ano).

## Software Design and Architecture (`software-design-architecture`)

- [ ] **SW-01** Regras de negócio não importam framework web, ORM ou SDK de terceiros diretamente.
- [ ] **SW-02** Cada módulo tem fronteira explícita (o que expõe para os outros) e não acessa as tabelas de outro módulo.
- [ ] **SW-03** Integrações externas (pagamento, e-mail, IA) ficam atrás de um adapter com interface própria.
- [ ] **SW-04** Funções e classes pequenas, com nomes do vocabulário do negócio.
- [ ] **SW-05** Sem duplicação de regra de negócio: uma regra, um lugar.
- [ ] **SW-06** Composição em vez de herança profunda; dependências injetadas, não criadas dentro da função.
- [ ] **SW-07** Validação de entrada na borda (API/formulário); o domínio recebe dados já válidos.
- [ ] **SW-08** Nenhum código morto ou abstração não usada (YAGNI).

## Technical Writer (`technical-writer`)

- [ ] **DOC-01** README com: o que é, como rodar localmente, variáveis de ambiente necessárias (sem valores secretos), como testar e como implantar.
- [ ] **DOC-02** GROMA.md atualizado com cada decisão de arquitetura e seu tradeoff.
- [ ] **DOC-03** Cada mudança de arquitetura gera um ADR numerado em docs/adr/.
- [ ] **DOC-04** Código público e APIs têm comentários explicando o porquê, não o quê.
- [ ] **DOC-05** Documentação escrita para o leitor alvo (dev, parceiro ou usuário final), com exemplos executáveis.

## QA (Quality Assurance) (`qa`)

- [ ] **QA-01** Toda regra de negócio nova vem com teste unitário cobrindo caso normal, limite e erro.
- [ ] **QA-02** Todo bug corrigido ganha primeiro um teste que reproduz o bug (falha antes da correção, passa depois).
- [ ] **QA-03** Fluxos críticos têm teste ponta a ponta.
- [ ] **QA-04** CI roda lint, checagem de tipos e testes em todo push e bloqueia merge com falha.
- [ ] **QA-05** Testes independentes entre si, rápidos e sem depender de serviços externos reais (usar mocks ou contêineres).
- [ ] **QA-06** Dados de teste não usam dados reais de clientes.

## DevSecOps (`devsecops`)

- [ ] **SEC-01** Nenhum segredo (chave de API, senha, token) no código ou no repositório; usar variáveis de ambiente ou cofre de segredos.
- [ ] **SEC-02** Arquivo .env no .gitignore e um .env.example sem valores reais.
- [ ] **SEC-03** Varredura automática de dependências vulneráveis no CI (Dependabot, npm audit, pip-audit).
- [ ] **SEC-04** Toda entrada externa é validada e sanitizada; consultas ao banco parametrizadas.
- [ ] **SEC-05** Princípio do menor privilégio em contas de nuvem, banco e tokens.
- [ ] **SEC-06** Dados pessoais: coletar o mínimo, registrar a finalidade, permitir exclusão/exportação a pedido do titular (LGPD).
- [ ] **SEC-07** HTTPS em todo lugar e cabeçalhos de segurança configurados.
- [ ] **SEC-08** Logs nunca registram senhas, tokens ou dados de cartão.

## Git and GitHub (`git-github`)

- [ ] **GIT-01** Commits pequenos e descritivos, um assunto por commit.
- [ ] **GIT-02** Uma branch por tarefa; pull request com descrição do que mudou e por quê.
- [ ] **GIT-03** main protegida: merge só com CI verde.
- [ ] **GIT-04** .gitignore cobre dependências, builds, .env e arquivos do sistema.
- [ ] **GIT-05** Tags ou releases marcam versões publicadas, para poder voltar.

## Code Review Best Practices (`code-review-best-practices`)

- [ ] **CR-01** Cada pull request é pequeno o bastante para revisar em 15 minutos.
- [ ] **CR-02** Revisão confere: o código faz o pedido, tem testes, não quebra decisões do GROMA.md e não introduz segredo ou dependência desnecessária.
- [ ] **CR-03** Mudanças que contrariam o GROMA.md são bloqueadas até virar ADR.

## Vibe Coding (`vibe-coding`)

- [ ] **VC-01** Antes de cada tarefa, a IA relê o GROMA.md e os itens aplicáveis do checklist.
- [ ] **VC-02** Uma tarefa por vez, com critério de pronto definido antes de começar.
- [ ] **VC-03** Toda tarefa termina com testes passando e commit; nunca acumular horas de mudanças sem commit.
- [ ] **VC-04** Nenhuma dependência nova sem justificativa registrada.
- [ ] **VC-05** Explicar a mudança em linguagem simples antes de aceitar.

## Frontend (`frontend`)

- [x] **FE-01** Componentes pequenos e reutilizáveis, com estilos consistentes (design tokens ou Tailwind).
- [x] **FE-02** Estados de carregamento, vazio e erro tratados em toda tela que busca dados.
- [ ] **FE-03** Formulários validam no cliente e no servidor.
- [x] **FE-04** Acessibilidade básica: HTML semântico, rótulos em campos, contraste, navegação por teclado.
- [x] **FE-05** Responsivo: testado em celular e desktop.
- [x] **FE-06** Nenhum segredo no código do navegador (tudo que vai ao front é público).

## HTML (`html`)

- [x] **HTML-01** HTML semântico (header, main, nav, button em vez de div clicável).
- [x] **HTML-02** Atributo lang='pt-BR' e alt em imagens.

## CSS (`css`)

- [x] **CSS-01** Um método de estilo só no projeto (Tailwind ou CSS Modules).
- [x] **CSS-02** Layout com flexbox/grid; mobile-first.

## SEO (`seo`)

- [x] **SEO-01** Título e descrição únicos por página; tags Open Graph.
- [ ] **SEO-02** sitemap.xml e robots.txt.
- [x] **SEO-03** URLs legíveis e estáveis; redirecionamento 301 ao mudar.
- [ ] **SEO-04** Core Web Vitals no verde (ver frontend-performance).
- [x] **SEO-05** Dados estruturados (schema.org) em produtos e artigos.

## UX Design (`ux-design`)

- [ ] **UX-01** Fluxo principal descrito em passos no GROMA.md.
- [x] **UX-02** Toda ação tem retorno visível (sucesso, erro, carregando).
- [x] **UX-03** Linguagem da interface é a do usuário, não a do banco de dados.
- [x] **UX-04** Formulários mínimos: só pedir o que é necessário agora.

## Product Design (`product-design`)

- [ ] **PD-01** Problema, usuário-alvo e métrica de sucesso escritos no GROMA.md.
- [ ] **PD-02** Lista explícita do que fica fora da v1.

## Frontend Performance Best Practices (`frontend-performance-best-practices`)

- [ ] **FPF-01** Imagens em formato moderno (WebP/AVIF), com tamanho certo e carregamento preguiçoso.
- [x] **FPF-02** JavaScript dividido por rota; nada de bibliotecas pesadas para tarefas simples.
- [x] **FPF-03** Fontes otimizadas e pré-carregadas.
- [ ] **FPF-04** Recursos estáticos em CDN com cache longo.
- [ ] **FPF-05** Lighthouse ≥ 90 nas páginas principais, medido no CI ou a cada release.

## Itens do projeto

<!-- itens-do-projeto:inicio -->
- [ ] (acrescente aqui requisitos específicos deste projeto)
<!-- itens-do-projeto:fim -->

## Dispensados

(nenhum)
