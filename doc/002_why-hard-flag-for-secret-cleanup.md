# Por que --hard é o melhor trade-off para limpeza de segredos

## Contexto

Escolha da flag de `git reset` no cenário `scenario/reset`, onde o objetivo é apagar dois commits que contêm uma API key hardcoded e recomeçar com código limpo.

## Por que

As três flags eliminam os commits do histórico, mas diferem no que deixam para trás:

- **`--soft`** mantém as mudanças no staging area. O `app.js` com o segredo fica staged, pronto para ser commitado de novo por descuido. Em um cenário de limpeza de segredos, manter o conteúdo comprometido no staging vai contra o propósito.
- **`--mixed`** tira do staging mas mantém os arquivos no working directory. O segredo ainda está ali como arquivo não-rastreado — exige que o desenvolvedor lembre de apagar manualmente cada arquivo afetado. É um passo extra e um risco de erro humano.
- **`--hard`** limpa tudo: histórico, staging e working directory. O diretório volta ao estado do commit alvo (neste caso, vazio). Elimina qualquer chance de o segredo permanecer esquecido em algum arquivo local.

O trade-off de `--hard` é a perda de qualquer trabalho não commitado — mas neste cenário não há trabalho a preservar, apenas conteúdo comprometido que queremos eliminar. Por isso `--hard` é a escolha mais segura e direta.
