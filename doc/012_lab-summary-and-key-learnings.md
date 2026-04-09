# Resumo do lab e aprendizados principais

## Contexto

Consolidação dos aprendizados do git-security-lab, onde foram praticados dois cenários de limpeza de segredos (`scenario/reset` e `scenario/rebase`) e documentado um terceiro (`scenario/filter`) como referência teórica.

## O problema estudado

Um segredo (`sk-12345-SUPER-SECRETA-99`) foi commitado hardcoded no `app.js`. Um segundo commit "corrigiu" movendo a chave para `.env` — mas o segredo permaneceu acessível no histórico Git via `git log -p`. Apagar o segredo do código atual não apaga do histórico.

## Regra número 1

Antes de qualquer comando Git: **revogar a chave no provedor imediatamente**. Reescrever histórico é contenção futura, não correção retroativa. Quem já clonou ou acessou o repositório pode ter o segredo.

## Técnicas praticadas

### git reset --hard (doc 001–006)

- Apaga commits de forma bruta e recria do zero
- A escolha da flag depende do perfil: `--hard` zera tudo de uma vez (menos margem de erro), `--soft` mantém no staging dando controle total (ver doc 013), `--mixed` deixa no working directory
- `HEAD~N` indica quantos commits voltar — exige um commit ancestral válido como destino
- **Quando é útil de verdade:** apenas quando o commit com o segredo ainda não foi pushed
- **Limitação principal:** descarta todos os commits posteriores ao alvo, incluindo trabalho legítimo de outros devs
- **Limitação do lab:** `HEAD~2` falhou porque só havia 2 commits (sem ancestral). Solução: `git update-ref -d HEAD`

### git rebase -i (doc 008–009)

- Correção cirúrgica: edita apenas o commit com o segredo, preserva todos os commits posteriores
- Fluxo: marcar o commit como `edit`, corrigir o arquivo, `git commit --amend --no-edit`, `git rebase --continue`
- Conflitos podem ocorrer quando o commit seguinte altera o mesmo arquivo — resolução manual necessária
- `git stash` foi necessário para guardar mudanças não commitadas antes do rebase
- **Limitação do lab:** `HEAD~2` falhou pelo mesmo motivo do reset. Solução: `git rebase -i --root`

### git filter-repo (doc 010 — não praticado)

- Reescrita completa do histórico: varre todos os commits, arquivos e branches
- Necessário quando o segredo está espalhado em dezenas de commits, múltiplos arquivos ou branches
- Custo operacional alto: invalida todos os clones, reescreve todos os hashes, exige coordenação do time inteiro
- Na prática, executado pelo time de segurança ou DevOps como resposta a incidente

## Comparação das técnicas

| Aspecto | reset | rebase -i | filter-repo |
|---|---|---|---|
| Precisão | Bruta — apaga tudo | Cirúrgica — edita um commit | Total — varre tudo |
| Preserva commits posteriores | Não | Sim | Sim |
| Complexidade | Baixa | Média | Alta |
| Quando usar | Antes do push, commit recente | Commit recente, poucos commits acima | Segredo antigo, espalhado, múltiplas branches |
| Custo operacional | Baixo | Médio (force push) | Alto (invalida todos os clones) |

## O que o histórico não perdoa

- `git reset` limpa a branch local, mas reflog e objetos soltos guardam os commits antigos por ~90 dias — porém o reflog é exclusivamente local, com o mesmo nível de risco do `.env` na mesma máquina (ver doc 013)
- `git rebase` reescreve o histórico, mas também deixa dangling commits acessíveis localmente
- Após reescrever o histórico, `git push -f` sobrescreve o remote — é o passo que fecha o ciclo de limpeza remota
- Nenhuma técnica afeta clones que já existem — a revogação da chave é a única proteção real
- Plataformas como GitHub mantêm commits acessíveis por URL direta mesmo após force push — é necessário contatar o suporte para purgar

## Propagação entre branches

Commits não se propagam automaticamente entre branches. O segredo apareceu em todas as branches do lab porque foram criadas a partir de um ponto que já incluía o commit com o segredo. Uma branch criada antes do commit ruim não o teria.

## Aprendizados operacionais do lab

- `doc/` deve ficar no `.gitignore` durante o desenvolvimento para que notas de aprendizado não dependam de branches
- Labs com histórico mínimo (2 commits) impedem o uso de `HEAD~N` — considerar adicionar um commit inicial neutro em labs futuros
- `git stash` é essencial quando operações como rebase exigem working directory limpo

## Limitação central do lab (doc 013)

O lab cobre a mecânica local do Git mas não simula o cenário remoto. Sem remote, não exercita o `push -f` como resolução, a comunicação com o time, nem a validação de que o remote ficou limpo. Isso enviesou o peso dado ao reflog (local) em detrimento do risco remoto (o que realmente importa em produção).
