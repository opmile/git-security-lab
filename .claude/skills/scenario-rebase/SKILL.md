---
name: scenario-rebase
description: Orienta o cenário de rebase interativo. Use quando quiser praticar a correção cirúrgica de um commit ruim recente sem apagar todo o histórico subsequente.
---

## Objetivo pedagógico

O rebase interativo permite editar, reordenar ou remover commits específicos. Neste cenário, o objetivo é voltar ao commit com o segredo, emendá-lo com o código correto, e reescrever o histórico como se o erro nunca tivesse acontecido.

## Pré-condição

Confirme que o usuário está na branch `scenario/rebase`:

```bash
git branch --show-current
```

## Orientação passo a passo

Não execute os comandos. Apresente cada passo, explique o que acontecerá e aguarde o usuário executar.

### Passo 1 — Identificar o commit alvo

```bash
git log --oneline
```

O usuário verá dois commits. O mais antigo é o commit com o segredo. Peça que copie o hash do commit **anterior** a ele — ou use a notação `HEAD~2` se for o segundo commit da branch.

### Passo 2 — Iniciar o rebase interativo

```bash
git rebase -i HEAD~2
```

Explique: isso abre um editor com a lista dos últimos dois commits. Cada linha começa com `pick`.

### Passo 3 — Marcar o commit para edição

No editor, instrua o usuário a mudar `pick` para `edit` na linha do primeiro commit (o com o segredo). Salvar e fechar.

Explique que o Git vai "pausar" naquele commit, como se o tempo tivesse voltado para aquele momento. O working directory vai refletir o estado do código naquele ponto.

### Passo 4 — O momento de pausa (ponto crítico)

O terminal mostrará algo como:
```
Stopped at abc1234... feat: add API integration
You can amend the commit now, with
  git commit --amend
Once you are satisfied with your changes, run
  git rebase --continue
```

Explique: o usuário está literalmente dentro do commit. Agora é o momento de corrigir o arquivo.

### Passo 5 — Corrigir o arquivo

Instrua o usuário a editar `app.js` manualmente, substituindo a string hardcoded por `process.env.API_KEY`. Depois:

```bash
git add app.js
git commit --amend --no-edit
```

`--no-edit` mantém a mensagem do commit original. O commit é reescrito com o conteúdo correto.

### Passo 6 — Continuar o rebase

```bash
git rebase --continue
```

O Git vai reaplicar o segundo commit por cima. Se não houver conflito, o rebase termina automaticamente.

### Passo 7 — Force push

```bash
git push --force-with-lease origin scenario/rebase
```

Explique a diferença entre `--force` e `--force-with-lease`: o segundo falha se alguém tiver pushado algo que você não tem localmente, evitando sobrescrever trabalho de outros.

### Passo 8 — Verificar

Peça ao usuário para rodar `/check-leak`. O segredo não deve aparecer em nenhum commit do histórico local reescrito.

### Conclusão do cenário

Resuma:
- Rebase interativo é cirúrgico: reescreve commits específicos sem descartar o histórico posterior
- Funciona bem quando o commit ruim é recente e há poucos commits por cima
- Quanto mais commits foram feitos após o erro, maior o risco de conflitos durante o rebase
- Ainda exige force push — as mesmas implicações de propagação do reset se aplicam