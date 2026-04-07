# Como usar HEAD no git reset

## Contexto

Referência `HEAD~N` usada com `git reset` para indicar quantos commits voltar no histórico. Aplicado no cenário `scenario/reset` de limpeza de segredos.

## Por que

`HEAD` aponta para o commit atual da branch. O sufixo `~N` indica quantos commits para trás a partir dele:

- `HEAD~1` (ou `HEAD~`) — volta 1 commit
- `HEAD~2` — volta 2 commits
- `HEAD~0` (ou `HEAD` sem sufixo) — não volta nada

`git reset --hard` sem especificar um alvo equivale a `HEAD~0` — não faz nada útil. É sempre necessário indicar para onde voltar.

No cenário do lab existem apenas 2 commits, então `HEAD~2` leva para antes do primeiro commit, deixando a branch vazia. Se houvesse 10 commits e o segredo estivesse no 8º, seria necessário usar `HEAD~3` para voltar 3 commits e alcançar o ponto anterior ao problema.

Também é possível passar um hash diretamente em vez de `HEAD~N`:

```bash
git reset --hard abc1234
```

Isso move a branch para aquele commit específico, útil quando se sabe exatamente para qual ponto voltar.
