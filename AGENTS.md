# AGENTS

<!-- arquiteto-roadmap:inicio -->
## Arquitetura deste projeto

A arquitetura está decidida e registrada. Antes de mexer em código, conheça estes dois arquivos:

- **GROMA.md**: decisões de arquitetura, tradeoffs aceitos, grafo do sistema e histórico (ADRs).
- **CHECKLIST-ARQUITETURA.md**: requisitos permanentes que vieram dessas decisões.

### Em toda tarefa de código (sem chamar a skill)

1. Identifique quais itens do CHECKLIST-ARQUITETURA.md a tarefa toca e trate-os como requisitos.
2. Siga as decisões do GROMA.md. Se a tarefa parecer exigir contrariar uma delas, pare e diga
   isso em linguagem simples: é sinal de mudança de arquitetura (ver abaixo).
3. Antes de dar a tarefa por concluída, confira os itens tocados e marque `[x]` os que passaram
   a ser garantidos. Testes passando e commit no fim de cada tarefa.

### Quando chamar a skill `arquiteto-roadmap`

Chame a skill (entrevista + cartões + revisão) **somente** nestes casos:

- **Sistema novo**, ou projeto sem GROMA.md.
- **Mudança de arquitetura**: trocar ou acrescentar banco, nuvem, estilo de API, framework,
  forma de login, separar ou juntar serviços, ou qualquer coisa que contrarie o GROMA.md.
- **Debug generalizado**: o bug volta depois de corrigido, atravessa vários módulos, é lentidão
  ou inconsistência de dados sem causa clara, ou já houve duas tentativas de correção sem sucesso.
- **Feature com requisitos adicionais**: a feature traz algo que a arquitetura ainda não tem,
  como novo tipo de dado sensível (pessoal, pagamento, saúde), nova integração externa, novo tipo
  de usuário ou permissão, nova plataforma (app mobile, API pública), tempo real, processamento
  em segundo plano, componente de IA, nova exigência de escala ou de conformidade.

**Não chame a skill** para features que cabem na arquitetura atual (nova tela, novo campo, novo
relatório com os dados que já existem), correções localizadas, ajustes visuais, textos, testes
ou refatorações dentro de um módulo. Nesses casos, o CHECKLIST basta.

Na dúvida, pergunte a si mesmo: "a tarefa obriga a mudar uma linha da tabela de decisões do
GROMA.md, ou a acrescentar uma?" Se sim, chame a skill. Se não, siga o checklist.
<!-- arquiteto-roadmap:fim -->
