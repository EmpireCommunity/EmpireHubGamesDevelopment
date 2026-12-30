# `game.ini` campo a campo

> O [validador](validador.md) confere este formato. O EmpireHub usa o `game.ini` dos jogos que a equipe instala; os oito jogos atuais, em [`games/`](https://github.com/EmpireCommunity/EmpireHubGames/tree/main/games), são bons exemplos.

O arquivo fica em `games/<id>/game.ini` e é a única fonte de metadados do módulo. Os limites abaixo são os do formato atual, usado pelos jogos de [Mesa](../05-qualidade/peso-e-desempenho.md).

## Gramática exata

Para que dois leitores nunca discordem sobre um mesmo arquivo, siga estas regras à risca:

- **Codificação e tamanho:** UTF-8 sem BOM, quebras LF ou CRLF (normalizadas para LF), máximo de **16 384 bytes** e **500 linhas**.
- **Caracteres proibidos:** caracteres de controle (`\u0000`–`\u001F`, exceto tab/quebra de linha, e `\u007F`) e códigos bidirecionais Unicode (`\u202A`–`\u202E`, `\u2066`–`\u2069`).
- **Comentários:** somente linhas inteiras começando com `#` ou `;` (com espaços opcionais antes). **Não existem comentários no fim da linha.**
- **Seções:** `[secao]` ou `[prefixo.subid]` (apenas `[a-z0-9._-]+`). Seções **duplicadas ou desconhecidas** causam erro.
- **Chaves e valores:** `chave = valor` (separado no primeiro `=`; chave em `[a-z0-9_]+`). Chaves **duplicadas ou desconhecidas** causam erro. Espaços nas pontas são removidos.
  - Valores entre aspas duplas `"..."` aceitam apenas `\"`, `\\` e `\n`.
  - Valores sem aspas são literais.
  - Não existem valores multilinha, expansão de variáveis nem **HTML** (apenas texto puro).
- **Tipos:**
  - `bool`: estritamente `true` ou `false`.
  - `int`: inteiro decimal `^[0-9]+$`.
  - `enum-list`: tokens separados por vírgula.
  - Listas ordenadas de texto usam chaves numeradas contínuas (`step_1`, `step_2`, ...) na própria seção, para que vírgulas dentro das frases nunca quebrem a leitura.

## Seção `[game]`

| Campo | Tipo e limite | Obrigatório | Para que serve |
|---|---|---:|---|
| `schema` | `int` = `1` | Sim | Versão do formato do `game.ini` |
| `id` | `^[a-z][a-z0-9-]{1,31}$` (não reservado) | Sim | Identificador do jogo; deve ser igual ao nome da pasta `games/<id>/`. Não pode ser: `shared`, `fonts`, `sounds`, `bridge`, `tests`, `dev`, `art`, `wood`, `godot`, `games`, `tools`, `rules`, `docs`, `build`, `node_modules`, `constructor`, `prototype`, `proto` nem palavras reservadas de JavaScript |
| `name` | texto, 1–40 caracteres (pt-BR) | Sim | Título exibido no catálogo do hub |
| `version` | semver `^\d+\.\d+\.\d+$` | Sim | Versão do módulo do jogo |
| `active` | `bool` | Sim | `false` remove o jogo do catálogo (o histórico de partidas antigas mantém um nome alternativo) |
| `runtime` | `godot` \| `web` | Sim | Tecnologia da mesa (`web` **Ainda não existe** no hub) |
| `entry` | `^[a-z0-9_-]+\.(tscn\|js)$` | Sim | Godot: `<arquivo>.tscn`; Web: o script de entrada em `web/`, `index.js` |
| `categories` | 1–3 de `estrategia`, `tabuleiro`, `bar`, `precisao` | Sim | Categorias no catálogo |
| `description` | texto, 10–160 caracteres (pt-BR) | Sim | Resumo curto no cartão do catálogo |
| `cover` | fixo `cover.webp` | Sim | Capa em WebP (bytes mágicos conferidos, máx. **100 KiB**, máx. **1280 × 720**) |
| `low_score_wins` | `bool` (padrão `false`) | Não | `true` quando menor pontuação vence (ex.: erros ou cartas restantes) |
| `author` | texto, 1–60 caracteres | Sim | Nome de quem criou o jogo ou equipe |
| `licence` | um destes códigos SPDX: `MIT`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, `ISC`, `CC0-1.0` | Sim | Precisa ser compatível com a licença MIT do repositório |

## Seção `[how_to_play]`

Passos ordenados de como jogar (pt-BR):

| Campo | Tipo e limite | Obrigatório |
|---|---|---:|
| `step_1` .. `step_N` | 1 a 12 textos contínuos, cada um com 5–240 caracteres | Sim |

## Seção `[credits]` (opcional)

Atribuições de assets e bibliotecas de terceiros:

| Campo | Tipo e limite | Obrigatório |
|---|---|---:|
| `credit_1` .. `credit_N` | 0 a 16 textos contínuos, cada um com 3–160 caracteres | Não |

## Seção `[media]` (opcional)

Capturas opcionais da mesa mostradas nos detalhes do jogo:

| Campo | Tipo e limite | Obrigatório |
|---|---|---:|
| `shot_turn` | `shots/<nome>.webp`, `<nome>` em `^[a-z0-9-]{1,32}$` (máx. **150 KiB**, máx. **1920 × 1080**) | Não |
| `shot_turn_alt` | texto alternativo, máx. 160 caracteres | Se `shot_turn` existir |
| `shot_watch` | `shots/<nome>.webp`, `<nome>` em `^[a-z0-9-]{1,32}$` (máx. **150 KiB**, máx. **1920 × 1080**) | Não |
| `shot_watch_alt` | texto alternativo, máx. 160 caracteres | Se `shot_watch` existir |

## Seções `[mode.<mode_id>]`

Entre **1 e 8** seções, com `<mode_id>` em `^[a-z0-9-]{1,32}$`. A **ordem no arquivo** é a ordem exibida na interface, e cada `<mode_id>` precisa bater exatamente com `rules.modes` exportado pelas regras. Os modos usam subseções nomeadas porque o formato INI não tem listas de objetos.

| Campo | Tipo e limite | Obrigatório |
|---|---|---:|
| `name` | texto, 1–32 caracteres (pt-BR) | Sim |
| `help` | texto, 10–180 caracteres (pt-BR) | Sim |
| `min_players` | `int`, 1–8 | Sim |
| `max_players` | `int`, 1–8 (`min_players <= max_players`) | Sim |
| `teams` | `bool` (`true` exige número par de jogadores) | Sim |
| `clock` | `none` \| `turn` \| `bank` | Sim |
| `turn_ms` | `int`, `5000`–`300000` | Se `clock = turn` |
| `bank_ms` | `int`, `30000`–`3600000` | Se `clock = bank` |
| `increment_ms` | `int`, `0`–`60000` | Se `clock = bank` |

## Seção `[cosmetic.<cid>]` (reservada, **ainda não existe**)

Reservada para futuros cosméticos gratuitos por jogo carregados sob demanda (`name`, `slot`, `asset` relativo à pasta do jogo). O hub ignora essa seção até que esse recurso exista.

## Exemplos completos

### Jogo em Godot (`games/truco/game.ini`)

```ini
[game]
schema = 1
id = truco
name = Truco
version = 1.0.0
active = true
runtime = godot
entry = truco.tscn
categories = estrategia, bar
description = Truco Paulista: ganhe as vazas e chegue a 12.
cover = cover.webp
author = Empire Community
licence = MIT

[how_to_play]
step_1 = Receba 3 cartas; o vira define a manilha.
step_2 = Vence quem chegar primeiro a 12 pontos.

[mode.paulista]
name = Paulista
help = 1 contra 1, até 12 pontos, com manilha virada.
min_players = 2
max_players = 2
teams = false
clock = turn
turn_ms = 45000

[mode.paulista-duplas]
name = Paulista em duplas
help = 2 contra 2, até 12 pontos: parceiro à sua frente.
min_players = 4
max_players = 4
teams = true
clock = turn
turn_ms = 45000
```

### Jogo na web (`games/velha/game.ini`)

```ini
[game]
schema = 1
id = velha
name = Jogo da Velha
version = 1.0.0
active = true
runtime = web
entry = index.js
categories = estrategia, tabuleiro
description = Alinhe três marcas antes do adversário.
cover = cover.webp
author = Comunidade
licence = MIT

[how_to_play]
step_1 = Dois jogadores marcam X e O no tabuleiro 3x3.
step_2 = Vence quem alinhar três marcas primeiro.

[mode.classico]
name = Clássico
help = Partida rápida 1 contra 1 no tabuleiro 3x3.
min_players = 2
max_players = 2
teams = false
clock = turn
turn_ms = 30000
```

**Próximo passo:** veja como validar o arquivo e adicionar idiomas extras em [Validador e idiomas](validador.md).
