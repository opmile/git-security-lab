# Git commit --amend no rebase interativo

## Contexto

Flag `--amend` usada com `git commit` durante a pausa do `git rebase -i` no cenário `scenario/rebase`, ao corrigir o commit que continha o segredo hardcoded.

## Por que

`--amend` modifica o último commit em vez de criar um novo. Ele substitui o commit atual por uma nova versão com as mudanças adicionadas ao staging.

Durante o rebase interativo, quando o Git pausa em um commit marcado com `edit`, o objetivo é **reescrever** aquele commit. Sem `--amend`, o `git commit` criaria um terceiro commit no meio do rebase — quebrando o fluxo. Com `--amend`, o commit original é substituído por uma versão corrigida, como se o erro nunca tivesse existido.

O `--no-edit` complementa mantendo a mensagem de commit original intacta, sem abrir o editor.

Fluxo completo dentro da pausa do rebase:

1. Corrigir o arquivo no working directory
2. `git add <arquivo>` — colocar a correção no staging
3. `git commit --amend --no-edit` — substituir o commit original pela versão limpa
4. `git rebase --continue` — reaplicar os commits seguintes por cima da versão corrigida
