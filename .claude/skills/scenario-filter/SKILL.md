---
name: scenario-filter
description: Orienta o cenário de git filter-repo. Use quando quiser praticar a limpeza definitiva de um segredo enterrado no histórico inteiro.
---

## Objetivo pedagógico

`git filter-repo` varre e reescreve todo o histórico do repositório, substituindo ou removendo conteúdo em todos os commits de todas as branches. É a ferramenta recomendada pelo GitHub para casos graves — um segredo que ficou meses no repo, em múltiplos arquivos, ou em branches antigas.

O custo: todos os hashes são reescritos. Colaboradores não podem fazer `git pull` — precisam clonar do zero.

## Pré-condição

Verifique se `git-filter-repo` está instalado:

```bash
git filter-repo --version
```

Se não estiver, instrua a instalar:
```bash
pip install git-filter-repo
```

Confirme que o usuário está na branch `scenario/filter`:
```bash
git branch --show-current
```

## Orientação passo a passo

Não execute os comandos. Apresente cada passo, explique o que acontecerá e aguarde o usuário executar.

### Passo 1 — Rodar /check-leak antes

Peça ao usuário para confirmar que o segredo está presente no histórico antes de qualquer operação.

### Passo 2 — Criar um clone limpo

`git filter-repo` exige que o repositório seja um clone fresh (sem remote configurado) ou que seja forçado com `--force`. A forma mais segura é clonar:

```bash
cd ..
git clone --no-local git-security-lab git-security-lab-clean
cd git-security-lab-clean
```

Explique: `--no-local` força o Git a copiar todos os objetos como se fosse um clone remoto, preservando o histórico completo para o filter-repo processar.

### Passo 3 — Executar o filter-repo

```bash
git filter-repo --replace-text <(echo "sk-12345-SUPER-SECRETA-99==>REMOVED_FOR_SECURITY")
```

Explique o que acontece: o filter-repo percorre cada objeto do histórico — todos os commits, em todas as branches — e substitui a string onde quer que ela apareça. O resultado é um histórico inteiramente novo com hashes diferentes.

### Passo 4 — Verificar localmente

Ainda dentro de `git-security-lab-clean`, instrua o usuário a rodar manualmente:

```bash
git log --all -p | grep "SUPER-SECRETA"
```

Deve retornar vazio.

### Passo 5 — Reconectar ao remoto e force push

```bash
git remote add origin <url-do-repo>
git push --force origin --all
git push --force origin --tags
```

### Passo 6 — Implicações para colaboradores

Explique claramente: após esse force push, o repositório remoto tem um histórico completamente diferente. Qualquer colaborador com uma cópia local precisa descartar e clonar do zero. Não existe `git pull` seguro depois de um filter-repo.

Se fosse um ambiente real, o próximo passo seria notificar o time e coordenar o descarte das cópias locais.

### Conclusão do cenário

Resuma:
- `filter-repo` é definitivo: limpa o histórico inteiro, não só os commits recentes
- É a ferramenta certa quando o segredo está há muito tempo no repo ou em muitos commits
- O custo operacional é alto: reescreve todos os hashes, invalida clones existentes
- Ainda não resolve cópias já feitas por terceiros — por isso revogar a chave no provedor vem sempre primeiro