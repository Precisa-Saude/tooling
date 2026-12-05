# Prazo de inatividade após o merge

Implementar uma política opcional do `precisa-worktree prune`, ativada por repositório. A configuração padrão e a limpeza de branches sem PR ficam fora do escopo.

Critérios: no teste de integração `merged worktree grace`, um worktree limpo e um com alterações sobrevivem antes de 24 horas. Depois do prazo, ambos saem; o teste deve recuperar o commit local, o índice e um arquivo não rastreado. Um PR aberto continua protegido. Executar `pnpm --filter @precisa-saude/worktree-cli test` e `typecheck`. Hoje um worktree limpo sai imediatamente, e um com alterações fica indefinidamente na versão atual do tooling.

Etapas: adicionar o teste com repositório temporário, implementar a opção no classificador e no comando, documentar a recuperação e validar. Publicação do pacote e commits dependem de aprovação.

Verificação: o teste falhou antes da mudança (um worktree removido antes do prazo) e passou depois, incluindo a recuperação do índice e do arquivo não rastreado. Os 89 testes do pacote e o typecheck passaram. ESLint sem erros, com um aviso de tamanho em `prune.ts`. O ensaio com o binário compilado no clone consumidor manteve o PR mesclado recente. O clone já tem a opção Git local ativa; o agendamento ainda chama o pacote anterior. Próximo passo: aprovação para commit, PR, publicação e atualização versionada do consumidor.
