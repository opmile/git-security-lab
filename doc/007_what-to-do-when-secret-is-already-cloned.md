# O que fazer quando o segredo já foi clonado por outros devs

## Contexto

Cenário em que o segredo já foi pushed e outros desenvolvedores clonaram o repositório antes da limpeza do histórico. Nenhum comando Git resolve a propagação que já aconteceu.

## Por que

Depois que alguém clonou, o histórico com o segredo está na máquina deles — fora do seu controle. Reescrever o histórico local ou remoto não afeta clones que já existem. O procedimento na prática envolve quatro ações:

1. **Revogar a chave no provedor imediatamente** — é o único passo que neutraliza o risco de verdade. A chave antiga para de funcionar, não importa quem a tenha.
2. **Reescrever o histórico** (com rebase ou filter-repo) para que novos clones não carreguem o segredo.
3. **Notificar o time** para que todos descartem seus clones antigos e clonem novamente a partir do repositório limpo.
4. **Invalidar caches** — plataformas como GitHub podem manter commits acessíveis por URL direta mesmo após force push. No GitHub, é necessário contatar o suporte para purgar commits órfãos.

Reescrever histórico é uma medida de **contenção futura**, não de correção retroativa. A única ação que protege contra quem já tem o segredo é a revogação.
