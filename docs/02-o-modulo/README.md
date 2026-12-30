# 2. O módulo (`games/<id>/`)

> **Vem mudança por aí.** O conteúdo da pasta do jogo e a exportação vão mudar no futuro. Leia [O que vai mudar](../o-que-vai-mudar.md).

> A pasta `games/<id>/`, o `game.ini` e o [validador](validador.md) estão na `main` do EmpireHubGames, e o CI exige as duas conferências. Um jogo novo **não aparece no EmpireHub** só por estar no repositório: a equipe o instala.

Este capítulo responde como organizar um jogo como um módulo independente e como descrevê-lo no arquivo obrigatório `game.ini`.

## Páginas deste capítulo

| Página | Pergunta que responde |
|---|---|
| [Pasta do módulo](README.md) | Quais arquivos e subpastas formam um jogo em `games/<id>/`? |
| [`game.ini` campo a campo](game-ini.md) | Qual é a gramática exata e o significado de cada campo obrigatório e opcional? |
| [Validador e idiomas](validador.md) | Como rodar o validador, traduzir textos (`i18n/<lang>.ini`) e o que significa cada erro? |

## Estrutura de um módulo (`games/<id>/`)

Cada jogo que dá para enviar hoje é da classe **Mesa** e fica em um módulo em `games/<id>/`. Se a ideia for maior, confira as [classes de jogo](../05-qualidade/peso-e-desempenho.md#qual-é-o-tamanho-do-seu-jogo) e fale com a equipe antes de começar.

```text
games/<id>/
├── game.ini          # obrigatório: metadados, modos, licença, textos em pt-BR
├── cover.webp        # obrigatório: capa do catálogo (WebP, até 100 KiB, até 1280×720)
├── rules/            # obrigatório: pacote @empirehub/rules-<id> (TypeScript puro)
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts
│       └── rules.test.ts
├── godot/            # obrigatório para jogos novos com runtime = godot (projeto Godot 4.8 próprio)
├── web/              # obrigatório se runtime = web (index.js, style.css e mídia; nenhum .html)
├── i18n/             # opcional: traduções extras em lista fixa (en.ini ou es.ini)
└── shots/            # opcional: capturas referenciadas em [media] (até 150 KiB, até 1920×1080)
```

- Jogos **novos** com `runtime = godot` têm seu próprio projeto Godot 4.8 dentro de `games/<id>/godot/`, com o arquivo indicado em `entry` (ex.: `velha.tscn`). Eles não entram na pasta `godot/` compartilhada.
- Os 8 jogos iniciais da plataforma mantêm suas cenas em `godot/<id>/`.
- Todo jogo Godot traz a ponte em `godot/bridge/` (`bridge.gd` e `messages.gd`), **sem alterações**. A comparação automática com os oficiais no CI **ainda não existe**.
- Fora desses dois arquivos, o jogo não pode usar `JavaScriptBridge`, rede, acesso a arquivos, `addons/`, GDExtension, `@tool` nem scripts compilados (`.gdc`). Código ofuscado ou minificado não é aceito.
- Quem escreve as regras de um jogo novo (você ou a equipe) **ainda está sendo decidido**: fale na [issue #74](https://github.com/EmpireCommunity/EmpireHubGames/issues/74) antes de começar.

## Como o hub carrega o módulo

- **Nada em disco decide em tempo de execução qual código roda no servidor.** O `game.ini` é lido apenas em **tempo de build** para gerar os registros estáticos do servidor e do catálogo.
- O `game.ini` **nunca** informa caminho arbitrário de módulo JavaScript ou TypeScript. As regras são sempre resolvidas pelo pacote `@empirehub/rules-<id>` dentro de `games/<id>/rules/`.
- O jogo só pode usar `window.EmpireBridge`. Não use `window.parent`, rede, armazenamento do navegador nem janelas novas: o hub não oferece isso a um jogo. O hub ainda não recebe jogos novos por este caminho.

---

**Próximo passo:** confira cada campo e a gramática exata em [`game.ini` campo a campo](game-ini.md).
