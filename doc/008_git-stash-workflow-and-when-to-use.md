# Git stash fluxo e quando usar

## Contexto

Comando `git stash` usado durante o cenário `scenario/rebase` quando o `git rebase -i --root` recusou executar por haver mudanças não commitadas no `.gitignore`.

## Por que

O stash é uma gaveta temporária do Git. Guarda mudanças não commitadas (staged e unstaged), limpa o working directory, e permite devolvê-las depois. Vários comandos (`rebase`, `checkout`, `merge`) exigem working directory limpo para funcionar — o stash é o meio-termo entre commitar algo inacabado e perder o trabalho.

Fluxo básico:

- `git stash` — guarda e limpa
- (executa a operação que precisava)
- `git stash pop` — devolve as mudanças e remove da gaveta

Outros comandos úteis:

- `git stash list` — lista todos os stashes (pode ter vários)
- `git stash apply` — aplica sem remover da gaveta (diferente do `pop`)
- `git stash drop` — descarta sem aplicar

É uma ferramenta de uso diário — troca de branch, rebase, revisão de PR, qualquer situação que exija working directory limpo com trabalho em progresso. Não deve ser usado como armazenamento de longo prazo: stash esquecido vira lixo. Se as mudanças já estão prontas, é melhor commitar de vez.
