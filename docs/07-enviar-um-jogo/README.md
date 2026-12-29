# 7. Enviar um jogo

> **Vem mudança por aí.** Parte do que se envia vai mudar no futuro. Tem arte sua? Leia antes de publicar os arquivos [O que vai mudar](../o-que-vai-mudar.md).

Quando o seu jogo estiver funcionando e conferido no [Checklist final](../05-qualidade/checklist.md), este capítulo mostra como enviá-lo para o repositório [`EmpireHubGames`](https://github.com/EmpireCommunity/EmpireHubGames).

## O que você envia

Hoje um jogo novo chega como ideia, arte, mesa e descrição das regras. Se o código das regras será enviado por você ou escrito pela equipe **ainda está sendo decidido**. Regras em TypeScript com testes são uma ótima descrição; combine na issue antes de enviá-las.

A pasta de cada jogo é `games/<id>/`, com um [`game.ini`](../02-o-modulo/README.md).

O repositório usa a licença MIT: o que você enviar passa a valer sob ela.

## Onde o seu jogo fica

Um jogo novo é **uma pasta só**, no mesmo formato dos [templates](../../templates/README.md), e o seu PR acrescenta apenas ela:

```text
games/<id>/
├── game.ini, cover.webp
├── rules/          # regras
├── godot/ ou web/  # mesa
└── dev/            # página de desenvolvimento
```

Os oito jogos atuais têm as regras em `games/<id>/rules/` e a mesa em `godot/<id>/`; um jogo novo traz a própria mesa.

## Páginas deste capítulo

| Página | Pergunta que responde |
|---|---|
| [Enviar passo a passo](branch-fork-pr.md) | Da issue ao pull request, o que fazer, na ordem? |
| [Modelo de pull request](pr-template.md) | O que preencher na descrição do PR? |
| [CI e revisão](ci-e-revisao.md) | O que o CI confere automaticamente e como funciona a revisão? |
| [Depois do merge](depois-do-merge.md) | Como o jogo passa a aparecer para quem joga no EmpireHub? |
| [Onde achar e propor ideias](ideias.md) | Como sugerir um jogo novo ou um modo diferente (issue #74)? |

> **Antes de começar um jogo novo:** abra uma conversa ou comente na [issue #74](https://github.com/EmpireCommunity/EmpireHubGames/issues/74) (ou em uma issue nova). Combinar antes evita retrabalho: quem decide o que entra no hub é a equipe.

---

**Próximo passo:** siga o [passo a passo](branch-fork-pr.md).
