# git-security-lab

Laboratório prático para aprender a remover segredos vazados do histórico Git — sem curso, sem tutorial pronto, sem interface gráfica. Apenas Git, terminal e raciocínio documentado.

## Por que este lab existe

Subir uma chave de API hardcoded é um dos erros mais comuns em desenvolvimento colaborativo. O problema é que a maioria dos devs descobre tarde demais que **deletar o segredo no próximo commit não resolve nada** — o Git tem memória, e qualquer pessoa com acesso ao repositório pode rodar `git log -p` e encontrar a chave em texto puro.

Esse tipo de conhecimento costuma ser adquirido por acidente: em ambiente de trabalho, sob pressão, com consequências reais. Este lab propõe o caminho inverso — **praticar o incidente antes que ele aconteça**, em um ambiente seguro e reproduzível.

## O que você vai aprender

- Por que deletar o arquivo no commit seguinte não resolve nada
- A diferença prática entre `git reset`, `git rebase -i` e `git filter-repo`
- Quando usar cada técnica e o custo de cada uma
- O que o reflog guarda e por que ele importa
- Por que **revogar a chave no provedor** vem sempre antes de qualquer comando Git

## O que torna este lab diferente

**Git desacoplado do GitHub.** Todo o lab funciona localmente, sem remote. Isso força o entendimento do que é repositório local vs remoto — coisas que muitas vezes são delegadas à interface gráfica e perdem clareza no processo.

**Você executa, não assiste.** As skills orientam e verificam, mas os comandos são digitados por você. A diferença entre pesquisar um conceito e ser forçado a executá-lo na mão é gritante — e é exatamente esse o ponto.

**Aprendizado colateral inevitável.** Ao praticar os cenários, você vai esbarrar em conceitos adjacentes: `git stash`, flags como `--amend` e `--no-edit`, o editor vim no rebase interativo, a notação `HEAD~N`. Cada lacuna que aparece é preenchida no contexto em que faz sentido.

**Questione tudo.** Fez merda? Pergunta por quê. Que comando é esse? Pra que serve essa flag? Aqui é espaço seguro pra isso. O lab foi construído com poucos fluxos — apenas executá-los te entrega uma fração do que você poderia aprender. O ganho real está em usar e abusar das perguntas.

## Pré-requisitos

- Git instalado
- [Claude Code](https://claude.ai/code) instalado e configurado
- (Opcional) `git-filter-repo` para o terceiro cenário (caso julgar necessário sua execução)

## Como usar

```bash
cd git-security-lab
claude
```

Depois, siga a sequência de skills:

| Etapa | Comando | O que faz |
|---|---|---|
| 1 | `/setup-lab` | Monta o ambiente: repo, commits, branches |
| 2 | `/check-leak` | Confirma que o segredo está no histórico |
| 3 | `/scenario-reset` | Pratica a tentativa ingênua com git reset |
| 4 | `/scenario-rebase` | Pratica a correção cirúrgica com rebase -i |
| 5 | `/scenario-filter` | Pratica a limpeza definitiva com filter-repo |

Rode `/check-leak` antes e depois de cada cenário para comparar resultados.

O guia detalhado está em [`instructions.md`](instructions.md).

## Referência rápida

| Técnica | Quando usar | Custo |
|---|---|---|
| `git reset --hard` | Antes do push, commit recente | Baixo — mas descarta tudo que veio depois |
| `git rebase -i` | Após o push, erro recente, poucos commits acima | Médio — force push necessário |
| `git filter-repo` | Erro antigo, múltiplos commits e branches | Alto — invalida todos os clones existentes |

**Regra que não muda:** revogue a chave no provedor antes de qualquer outra coisa.

## Documentação gerada na prática

O diretório `doc/` contém notas técnicas escritas durante a execução do lab, capturando o raciocínio por trás de cada decisão:

| Doc | Tema |
|---|---|
| 001 | Diferença entre `--hard`, `--soft` e `--mixed` |
| 002 | Por que `--hard` é o melhor trade-off para limpeza |
| 003 | Como usar `HEAD~N` no git reset |
| 004 | Trade-off do reset em codebases reais |
| 005 | Erro com `HEAD~2` e limitação do lab |
| 006 | Quando o reset é útil e propagação entre branches |
| 007 | O que fazer quando o segredo já foi clonado |
| 008 | Git stash: fluxo e quando usar |
| 009 | Git commit `--amend` no rebase interativo |
| 010 | Quando `git filter-repo` é necessário |
| 011 | Git cherry-pick para mover commits entre branches |
| 012 | Resumo do lab e aprendizados principais |
| 013 | Enquadramento de risco: local vs remoto |

Caso queira adicionar mais notas ao seu repo, se lembre de adicionar `doc/` ao `.gitignore` para evitar problemas no trabalho com as branches. 

## Contribuindo

Este lab foi construído para ser reproduzível e extensível. Se você quer contribuir:

**Pratique e documente.** Execute os cenários, escreva suas próprias notas no `doc/`, e abra um PR com o que aprendeu. Perspectivas diferentes sobre os mesmos cenários enriquecem o material.

**Melhore os cenários existentes.** Durante a prática, identificamos que o histórico mínimo de 2 commits impede o uso de `HEAD~N` — um commit inicial neutro resolveria isso. Melhorias como essa são bem-vindas.

**Crie novos cenários.** Algumas ideias:
- Segredo em arquivo binário
- Segredo commitado em múltiplas branches independentes
- Uso de pre-commit hooks para prevenção
- Integração com ferramentas de scanning (GitGuardian, Trufflehog)

**Adapte para seu time.** Se você lidera um time ou mentora outros devs, fork o lab e adapte os cenários para o contexto do seu projeto. A sequência de skills funciona como roteiro pronto para sessões de estudo em grupo.

## Próximos passos

Este lab ainda tem espaço para evoluir: adicionar mais contexto às skills para forçar questionamentos no usuário final, ou construir um repositório raiz que englobe múltiplos labs com esse mesmo propósito de aprendizado prático.

## Licença

Este repositório é um ambiente de estudo. Os segredos presentes são fictícios e intencionais.