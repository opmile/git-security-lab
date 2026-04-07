# Git cherry-pick para mover commits entre branches

## Contexto

Comando `git cherry-pick` usado ao final do lab para trazer um commit feito acidentalmente na branch `scenario/rebase` de volta para a `main`, sem mergear a branch inteira.

## Por que

`git cherry-pick` pega um commit específico de outra branch e aplica na branch atual. É como copiar e colar um único commit — sem trazer todo o histórico da branch de origem. Diferente do merge, que traz todos os commits e cria um commit de merge, o cherry-pick é pontual.

Situações comuns de uso:

- Commit feito na branch errada (o caso do lab)
- Trazer um hotfix de uma branch de feature para a main sem mergear a feature inteira
- Selecionar commits específicos para uma release

A flag `--no-commit` aplica as mudanças no staging area sem commitar automaticamente. Isso permite revisar, ajustar ou adicionar mais arquivos antes de commitar manualmente. Sem essa flag, o Git cria o commit imediatamente com a mesma mensagem do original.

Fluxo usado no lab:

```bash
git checkout main
git cherry-pick scenario/rebase --no-commit
# revisar com git status
# commitar manualmente
```
