# Quando git filter-repo é necessário

## Contexto

Ferramenta `git filter-repo` para reescrita completa do histórico Git. Cenário não praticado no lab, documentado como referência para situações de incidente grave.

## Por que

O rebase interativo funciona bem para correções pontuais — um commit, um arquivo, poucas camadas acima. Mas existem cenários onde ele não escala:

- **Segredo espalhado em dezenas de commits** — marcar `edit` em cada um é inviável e propenso a erro
- **Segredo em múltiplos arquivos e branches** — rebase opera por branch, seria necessário repetir o processo em cada uma
- **Histórico muito longo** — rebase com centenas de commits acima do segredo gera conflitos em cascata

O `filter-repo` resolve tudo de uma vez: varre o histórico inteiro do repositório e substitui ou remove a string em todos os commits, arquivos e branches automaticamente.

### Cenário crítico: atuação do time de segurança/DevOps

Na prática, quando o `filter-repo` é necessário, a situação já escalou para um incidente de segurança. O fluxo típico envolve:

1. **Detecção** — ferramentas de scanning (como GitGuardian, Trufflehog, ou GitHub Secret Scanning) alertam sobre o vazamento
2. **Revogação imediata** — o time de segurança invalida a credencial no provedor antes de qualquer ação no Git
3. **Avaliação de impacto** — verificar quem teve acesso, se a chave foi usada indevidamente, quais sistemas foram expostos
4. **Execução do filter-repo** — DevOps cria um clone limpo, executa a reescrita e faz force push em todas as branches e tags
5. **Comunicação ao time** — todos os desenvolvedores são notificados para descartar seus clones locais e clonar novamente, pois todos os hashes de commit foram reescritos
6. **Invalidação de caches** — no GitHub, é necessário contatar o suporte para purgar commits órfãos que ainda ficam acessíveis por URL direta
7. **Post-mortem** — documentar o incidente, revisar processos, implementar pre-commit hooks ou scanning automatizado para evitar recorrência

O custo operacional é alto: invalida todos os clones existentes, reescreve todos os hashes, quebra referências em PRs e issues, e exige coordenação com o time inteiro. Por isso é tratado como último recurso e geralmente executado por quem tem acesso administrativo ao repositório.