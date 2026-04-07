# Como usar este lab

Este repositório simula um erro real: subir uma chave de API hardcoded para o GitHub e tentar apagá-la depois. O objetivo é internalizar, na prática, que **o Git tem memória** — e aprender as três técnicas para lidar com isso.

---

## Antes de começar

Abra o Claude Code na raiz do projeto:

```bash
cd git-security-lab
claude
```

---

## Etapa 1 — Montar o ambiente

```
/setup-lab
```

O Claude Code vai criar os arquivos, fazer os commits iniciais e criar as branches de cada cenário. Você não precisa fazer nada manualmente aqui.

Ao final, você terá:
- dois commits na `main`: o primeiro com o segredo exposto, o segundo fingindo corrigi-lo
- três branches prontas: `scenario/reset`, `scenario/rebase`, `scenario/filter`

---

## Etapa 2 — Confirmar que o problema existe

```
/check-leak
```

Rode isso agora, antes de qualquer técnica. Veja o segredo aparecer no histórico. Esse é o estado que você vai tentar resolver em cada cenário.

Guarde mentalmente (ou anote) o output — você vai comparar depois.

---

## Etapa 3 — Praticar cada cenário

Faça os três cenários em ordem. Entre cada um, volte para o estado inicial com:

```bash
git checkout <branch-do-cenário>
```

### Cenário 1 — git reset (a tentativa ingênua)

```bash
git checkout scenario/reset
```

```
/scenario-reset
```

O Claude Code vai explicar cada passo antes de você executar. Sua tarefa é rodar os comandos no terminal e observar o que acontece — especialmente o momento em que o `/check-leak` mostra o histórico limpo localmente, mas a pergunta permanece: *e quem já clonou antes?*

### Cenário 2 — git rebase -i (correção cirúrgica)

```bash
git checkout scenario/rebase
```

```
/scenario-rebase
```

Preste atenção no momento em que o Git pausa no meio do rebase. Esse é o ponto mais importante do cenário — entender que você está literalmente "dentro" de um commit antigo, podendo editá-lo.

### Cenário 3 — git filter-repo (limpeza definitiva)

```bash
git checkout scenario/filter
```

```
/scenario-filter
```

Este cenário exige que você saia do diretório atual e trabalhe em um clone. Siga as instruções com atenção — o filter-repo reescreve todos os hashes e o impacto para colaboradores é real.

---

## Etapa 4 — Verificar após cada cenário

Após executar cada técnica, sempre rode:

```
/check-leak
```

Compare o resultado com o estado inicial da Etapa 2. O que mudou? O que ainda persiste?

---

## O que você deve saber ao terminar

- Por que deletar o arquivo no commit seguinte **não resolve nada**
- Quando usar reset, rebase e filter-repo — e o custo de cada um
- Por que **revogar a chave no provedor** vem sempre antes de qualquer comando Git
- O que o reflog guarda e por que ele importa

---

## Referência rápida

| Comando | Quando usar |
|---|---|
| `git reset --hard` | Antes do push. Desfaz localmente. |
| `git rebase -i` | Após o push, erro recente, poucos commits por cima. |
| `git filter-repo` | Erro antigo, múltiplos commits, limpeza definitiva. |

**Regra que não muda:** revogue a chave no provedor antes de qualquer outra coisa.