---
name: scenario-reset
description: Orienta o cenário de git reset. Use quando quiser praticar a tentativa "ingênua" de apagar um segredo com reset e entender por que ela é insuficiente.
---

## Objetivo pedagógico

Demonstrar que `git reset` reescreve o histórico local, mas não apaga o que já foi publicado no remoto. Quem clonou o repo antes do force push ainda tem o segredo.

## Pré-condição

Confirme com o usuário que está na branch `scenario/reset`:

```bash
git branch --show-current
```

Se não estiver, instrua: `git checkout scenario/reset`.

## Orientação passo a passo

Não execute os comandos. Apresente cada passo, explique o que acontecerá e aguarde o usuário executar.

### Passo 1 — Confirmar o estado inicial

Peça ao usuário para rodar `/check-leak` antes de qualquer coisa e observar que o segredo está no histórico.

### Passo 2 — Executar o reset

Instrua o usuário a rodar:

```bash
git reset --hard HEAD~2
```

Explique: isso move o ponteiro da branch dois commits para trás, como se os commits nunca tivessem existido localmente. O working directory volta ao estado anterior ao primeiro commit.

### Passo 3 — Recriar o código corretamente

Instrua o usuário a recriar `app.js` usando `process.env.API_KEY`, criar o `.env` e o `.gitignore`, e fazer um único commit limpo:

```bash
git add .
git commit -m "feat: add API integration with env vars"
```

### Passo 4 — Force push

```bash
git push --force origin scenario/reset
```

### Passo 5 — A ilusão

Agora peça ao usuário para rodar `/check-leak`. O histórico local estará limpo.

Então faça a pergunta: **"Se alguém clonou o repo entre o primeiro e o segundo push, o que eles têm?"**

Explique que o remoto teve os commits ruins por um período. O GitHub mantém commits referenciados por tempo variável. E qualquer clone feito nesse intervalo tem o histórico completo, incluindo o segredo.

### Conclusão do cenário

Resuma o aprendizado:
- `git reset` é útil para desfazer localmente antes do push
- Após o push, o reset resolve o seu histórico local mas não o histórico já propagado
- A regra que vale antes de qualquer comando: **revogar a chave no provedor imediatamente**