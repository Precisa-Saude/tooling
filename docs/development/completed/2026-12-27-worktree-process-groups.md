# Serviços de worktrees em segundo plano

## Objetivo

`dev --detach` deve devolver o controle ao terminal com os serviços ativos.
`stop`, `teardown` e `prune` devem encerrar o grupo mesmo depois que o
servidor fecha a porta, sem atingir outro grupo que reutilizou o mesmo PID.

## Estado atual

Antes da correção, `dev --detach` excedeu o tempo limite do teste de
regressão. Os 93 testes passaram após a correção, inclusive os que usam
pnpm com `node --watch`, removem registros órfãos e preservam um grupo
alheio. A verificação de tipos e a formatação passaram. A limpeza de registros
órfãos passou para `prune-registry.ts` para respeitar o limite de linhas.

## Próximos passos

Publicar o CLI após a revisão e atualizar a versão nos repositórios consumidores.

## Contexto

O encerramento por porta deixava o `node --watch` ativo. O CLI mantém a
busca por porta para registros antigos. A atualização dos consumidores
fica para depois da publicação.
