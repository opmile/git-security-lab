# Enquadramento de risco: local vs remoto

## Contexto

Reavaliação do peso dado ao reflog e ao `--hard` no lab, após feedback externo que expôs uma confusão entre risco local e risco remoto.

## Por que

### Reflog não é risco de exposição

O reflog é **exclusivamente local**. Não é clonado, não é pushado, não é acessível por outros devs. Tratar ele como rastro perigoso é desproporcional quando o `.env` com a mesma chave em texto puro já existe na mesma máquina.

O lab rodou sem remote, então o reflog era o único "rastro" visível após a limpeza. Isso enviesou a conclusão — num cenário real, o foco seria o remoto, não o local.

### O push -f fecha o ciclo remoto

Após reescrever o histórico (com reset, rebase ou filter-repo), `git push -f` sobrescreve o remote. Na prática de um time:

- Avisa no canal do time
- Force push
- Devs fazem pull com rebase ou reclonam

O push -f é o passo que realmente resolve o lado remoto — e o lab não exercita isso por não ter remote configurado.

### --soft como escolha válida

O lab concluiu que `--hard` é o melhor trade-off por eliminar margem de erro. Mas `--soft` mantém as mudanças no staging, dando controle total sobre o que entra no próximo commit. Erros cotidianos acontecem — se você sabe o que está fazendo, manter as mudanças staged não é risco, é controle. A escolha entre `--hard` e `--soft` depende do perfil de quem opera, não de uma regra absoluta.

### Limitação central do lab

O lab fornece um ambiente seguro para aprender a mecânica do Git sem medo de consequências. Mas ao não simular um remote, ele não cobre o cenário de mercado onde o ciclo completo de resposta a incidente inclui force push, comunicação com o time e validação do remote limpo.
