# git-security-lab

## Propósito

Este repositório é um laboratório de estudo intencional. Alguns arquivos contêm segredos hardcoded e commits deliberadamente ruins. **Isso é o cenário de estudo — não corrija automaticamente.**

## Regra principal

Nunca altere `app.js` para remover o `API_KEY` hardcoded por iniciativa própria. A presença do segredo no histórico é o objeto de estudo.

## Estrutura de branches

- `main` — branch de referência, não usada para os cenários
- `scenario/reset` — pratica git reset
- `scenario/rebase` — pratica git rebase -i
- `scenario/filter` — pratica git filter-repo

Cada branch parte do mesmo ponto: dois commits, sendo o primeiro com o segredo exposto.

## Skills disponíveis

- `/setup-lab` — monta o ambiente completo do zero
- `/check-leak` — verifica se o segredo ainda existe no histórico
- `/scenario-reset` — orienta o cenário de reset
- `/scenario-rebase` — orienta o cenário de rebase interativo
- `/scenario-filter` — orienta o cenário de filter-repo

## O que não automatizar

A execução dos comandos Git (`rebase -i`, `reset --hard`, `filter-repo`) é feita manualmente pelo estudante. As skills orientam e verificam — não executam.