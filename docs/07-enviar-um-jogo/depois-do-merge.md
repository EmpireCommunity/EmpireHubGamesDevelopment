# Depois do merge

Entrar na `main` do repositório público `EmpireHubGames` é a parte que você controla. A partir daí, a equipe responsável pela plataforma faz a integração no EmpireHub.

## O que acontece

1. Antes do merge, a equipe revisa o PR e pode pedir ajustes ou recusar o jogo.
2. Depois do merge, a equipe integra e testa o jogo no EmpireHub. Merge não significa que ele já aparece para quem joga.
3. Um jogo publicado pode ser desligado se der problema; correções vão por um novo PR.

## Regra importante sobre modos

**Um modo novo só aparece no catálogo do hub depois que a mesa já sabe desenhá-lo e o servidor já o conhece.** Se você implementar as regras de dois modos mas a mesa só suportar um, apenas o modo completo é liberado primeiro.

## Acompanhamento

- Correções e melhorias futuras seguem exatamente o mesmo fluxo de fork/branch e PR.
- Se uma mudança alterar o contrato comum (`GameRules` ou mensagens da ponte), combine antes na issue do PR ou com quem mantém o contrato.

---

**Próximo passo:** procurando uma ideia para o próximo jogo? Veja [Onde achar e propor ideias](ideias.md).
