# Trade-off do git reset em codebases reais

## Contexto

Limitação prática de `git reset --hard HEAD~N` quando o segredo não está nos commits mais recentes, aplicada a cenários com times de desenvolvimento e histórico longo.

## Por que

O reset é uma ferramenta de força bruta: para chegar ao commit com o segredo, ele apaga todos os commits que vieram depois — incluindo trabalho legítimo. Em um exemplo com 10 commits onde o segredo está no 8º, `HEAD~3` descarta 3 commits inteiros de código válido.

Em um time de desenvolvimento, isso significa:

- Código de outros devs jogado fora
- Necessidade de refazer ou cherry-pick manual de cada commit bom
- Coordenação com todos que já puxaram essas mudanças

E mesmo depois de todo esse custo, quem já clonou o repositório antes do force push ainda tem o segredo no histórico local.

O reset é a ferramenta mais simples, mas a mais destrutiva. Para cenários onde há commits legítimos após o segredo, `git rebase -i` (correção cirúrgica de um commit específico) ou `git filter-repo` (limpeza profunda de todo o histórico) são alternativas que preservam o trabalho do time.
