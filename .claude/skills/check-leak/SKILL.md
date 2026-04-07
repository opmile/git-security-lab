---
name: check-leak
description: Verifica se o segredo ainda existe no histórico Git. Use antes e depois de cada técnica de limpeza para comparar o resultado.
---

## Objetivo

Tornar visível se o segredo `sk-12345-SUPER-SECRETA-99` ainda existe em algum ponto do histórico Git — incluindo commits reescritos, branches remotas e reflogs.

## Passos

Execute cada verificação abaixo usando Bash e apresente os resultados de forma clara e separada.

### 1. Histórico local de todas as branches

```bash
git log --all -p | grep -n "SUPER-SECRETA"
```

Se retornar linhas, mostre: em qual commit aparece (rode `git log --all --oneline` para cruzar com o hash) e em qual contexto (adição ou remoção).

### 2. Reflog (commits "apagados" que ainda existem localmente)

```bash
git reflog | head -20
```

Explique brevemente para o usuário o que é o reflog e por que ele importa aqui.

### 3. Objetos soltos (dangling commits)

```bash
git fsck --lost-found 2>/dev/null | grep commit
```

Se houver objetos soltos, informe que eles ainda são acessíveis localmente até o próximo `git gc`.

## Apresentação do resultado

Ao final, exiba um resumo em formato de tabela simples:

| Verificação | Encontrou o segredo? |
|---|---|
| Histórico (git log) | Sim / Não |
| Reflog | Sim / Não |
| Objetos soltos | Sim / Não |

Se o segredo foi encontrado em alguma das verificações, reforce: **o dado ainda está exposto**. Lembre o usuário de que a primeira ação real seria revogar a chave no provedor, antes de qualquer comando Git.

Se nenhuma verificação encontrou o segredo, confirme que a limpeza foi bem-sucedida no histórico local — mas que colaboradores que já clonaram o repo ainda podem ter o dado.