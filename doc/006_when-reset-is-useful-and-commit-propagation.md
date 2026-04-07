# Quando o reset é útil e como commits se propagam entre branches

## Contexto

Dois pontos levantados durante o cenário `scenario/reset`: em qual situação o reset realmente resolve o problema, e por que o segredo apareceu em todas as branches do lab.

## Por que

### Quando o reset é realmente útil

O reset resolve o problema por completo em um único cenário: **o commit com o segredo ainda não foi pushed**. Se o commit existe apenas na máquina local, ninguém mais tem acesso a ele. Um `git reset --hard HEAD~1` elimina o commit e o conteúdo, e o segredo nunca sai da sua máquina. Não há propagação, não há necessidade de force push, não há risco para o time.

A partir do momento em que o push foi feito, o reset deixa de ser suficiente — ele limpa o histórico local, mas o commit já existe no remote e possivelmente em clones de outros desenvolvedores.

### Como commits se propagam entre branches

Um commit **não se propaga automaticamente** para outras branches. Cada branch é um ponteiro independente para um commit específico. O segredo só aparece em uma branch se:

1. **A branch foi criada a partir de um ponto que já inclui o commit** — é o que aconteceu no lab. As branches `scenario/reset`, `scenario/rebase` e `scenario/filter` foram criadas a partir da `main` depois dos dois commits. Todas nasceram já carregando o segredo.
2. **O commit foi trazido para a branch via merge ou rebase** — um `git merge` ou `git rebase` pode incorporar commits de outra branch, incluindo os que contêm segredos.

Se uma branch tivesse sido criada **antes** do commit com o segredo, ela não o teria. A propagação é consequência de ancestralidade e operações explícitas de integração, não de sincronização automática.
