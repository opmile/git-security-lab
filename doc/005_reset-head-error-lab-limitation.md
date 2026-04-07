# Erro com git reset --hard HEAD~2 e limitação do lab

## Contexto

No cenário `scenario/reset`, o comando sugerido `git reset --hard HEAD~2` falhou com o erro `fatal: ambiguous argument 'HEAD~2': unknown revision or path not in the working tree`.

## Por que

`HEAD~N` navega N commits para trás no histórico. O problema é que a branch tinha exatamente 2 commits — `HEAD~2` tenta apontar para o "avô" do commit atual, que não existe. Não há um commit ancestral antes do root commit para o Git resolver como destino do reset.

Em um repositório real com dezenas ou centenas de commits, `HEAD~2` funcionaria normalmente porque sempre haveria um commit anterior para servir de alvo. O erro é uma limitação específica do lab, que usa um histórico mínimo de apenas 2 commits para simplificar o cenário.

A solução foi usar `git update-ref -d HEAD`, que remove diretamente a referência do HEAD e deixa a branch em estado "sem commits" (orphan). O efeito prático é o mesmo: o histórico é apagado e os arquivos permanecem como untracked no working directory, prontos para serem deletados e recriados.

## Melhoria para próximos labs

Considerar criar o repositório com um commit inicial neutro (sem segredo) antes dos dois commits do cenário. Assim `HEAD~2` teria um ancestral válido para apontar, e o comando funcionaria como em um repositório real.
