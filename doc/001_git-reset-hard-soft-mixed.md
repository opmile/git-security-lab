# Diferença entre git reset hard soft mixed

## Contexto

Comando `git reset` com suas três flags principais, aplicado no cenário de limpeza de segredos do histórico Git (`scenario/reset`).

## Por que

`git reset` move o ponteiro da branch para um commit anterior, mas o que acontece com as mudanças depende da flag:

- **`--hard`** — apaga tudo. O commit sai do histórico, as mudanças somem do staging area e do working directory. Os arquivos voltam ao estado do commit alvo.
- **`--soft`** — só move o ponteiro da branch. O commit sai do histórico, mas as mudanças ficam no staging area (prontas para commit de novo). Os arquivos não mudam.
- **`--mixed`** (padrão se não passar flag) — move o ponteiro e limpa o staging, mas mantém as mudanças no working directory como arquivos modificados.

No cenário de limpeza de segredos usa-se `--hard` porque o objetivo é apagar tudo e recomeçar do zero — não faz sentido manter as mudanças que contêm o segredo.
