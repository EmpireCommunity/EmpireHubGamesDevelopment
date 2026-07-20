# Backlog Aberto de Ideias

> Lista viva. Adicione, remova, reordene por prioridade conforme o projeto evolui. Gerado a partir de [`../../gameslist.txt`](../../gameslist.txt) (convenção `game-<plataforma>-<nome>-<minPlayers>-<maxPlayers>`), com complexidade/tipo estimados editorialmente — ajuste conforme aprendizado real de implementação.

| Jogo | Jogadores | Complexidade | Tipo | Notas |
|---|---|---|---|---|
| Tic Tac Toe | 2-2 | Baixa | `requiresEngine: false` ou `true` | **Recomendado como primeiro exemplo** — grid 3x3, regras triviais, bom teste de slots 1:1 |
| Pedra-Papel-Tesoura | 2-2 | Baixa | `requiresEngine: false` | Não está no `gameslist.txt`, mas é o exemplo mais simples possível — rodadas rápidas |
| Dots and Boxes | 2-4 | Baixa-Média | `requiresEngine: true` | Grid de linhas, bom teste de input por aresta/ponto |
| Gomoku | 2-2 | Baixa-Média | `requiresEngine: true` | Grid maior que Tic Tac Toe, mesma família de lógica |
| Battleship | 2-2 | Média | `requiresEngine: true` | Informação oculta por jogador (tabuleiro do oponente) |
| Xadrez | 2-2 | Alta | `requiresEngine: true` | Regras complexas, bom teste de IA futura (oponente bot) |
| Dama (Checkers) | 2-2 | Média | `requiresEngine: true` | Peças + tabuleiro, boa prova de conceito de "piece" assets |
| Ludo | 2-4 | Média | `requiresEngine: true` | Dados + movimento de peões, 4 jogadores |
| Reversi/Othello | 2-2 | Média | `requiresEngine: true` | Captura por flanqueamento, grid 8x8 |
| Truco | 2-4 | Média-Alta | `requiresEngine: true` | Informação oculta por jogador, boa prova de visibilidade seletiva |
| Hearts | 4-4 | Média-Alta | `requiresEngine: true` | Múltiplas rodadas, pontuação acumulada |
| Blackjack | 2-8 | Média | `requiresEngine: true` | Dealer autoritativo no servidor, N jogadores simultâneos |
| President (Presidente) | 3-8 | Média-Alta | `requiresEngine: true` | Ranking de jogadores entre rodadas |
| Solitaire (Paciência) | 1-1 | Baixa-Média | `requiresEngine: true` | 1 jogador, bom teste de drag-and-drop de cartas |
| Minesweeper (Campo Minado) | 1-1 | Baixa | `requiresEngine: true` | Grid, 1 jogador, lógica de revelação simples |
| Sudoku | 1-1 | Baixa | `requiresEngine: false` | Grid pode ser HTML/CSS puro, 1 jogador |
| Tetris | 1-1 | Alta | `requiresEngine: true` | Física de queda de peças, loop de animação contínuo |
| Poker Texas Hold'em | 2-8 | Alta | `requiresEngine: true` | Múltiplas rodadas, pot, avaliação de mãos |
| Spades | 4-4 | Média-Alta | `requiresEngine: true` | Apostas por rodada, parceria fixa (2x2) |
| Crazy Eights | 2-7 | Média | `requiresEngine: true` | Regras simples de descarte, boa 2ª implementação depois de Tic Tac Toe |
| Dominoes (Dominó) | 2-4 | Média | `requiresEngine: true` | Encaixe de peças, lógica de validação mais rica |
| Sheep Fight | 2-2 | Média | `requiresEngine: true` | Arcade 1v1, física simples |
| Word Association | 4-8 | Baixa | `requiresEngine: false` | Baseado em texto, N jogadores, não precisa de slots 1:1 |
| Backgammon (Gamão) | 2-2 | Média-Alta | `requiresEngine: true` | Dados + movimento, regras de captura |
| Mancala | 2-2 | Baixa-Média | `requiresEngine: true` | Distribuição de sementes em poços, regras simples |
| Cheat (Trapaça/BS) | 3-10 | Média-Alta | `requiresEngine: true` | Blefe — jogador declara carta que pode não ter |
| Rummy | 2-4 | Média | `requiresEngine: true` | Formação de sequências/trincas |
| Yahtzee | 2-6 | Baixa-Média | `requiresEngine: true` | Dados, bom teste de asset "dice roll" reutilizável |
| Shuffleboard | 2-4 | Média | `requiresEngine: true` | Física de deslizamento, medição de distância |
| Snake | 1-1 | Baixa | `requiresEngine: true` | Arcade, 1 jogador, loop de movimento contínuo |
| Pong | 2-2 | Baixa | `requiresEngine: true` | Arcade, 2 jogadores, física de colisão simples |

## Ordem sugerida de implementação

1. **Tic Tac Toe** — primeiro jogo real, valida o pipeline completo (Core + Engine + template)
2. **Pedra-Papel-Tesoura** ou **Sudoku** — segundo exemplo `requiresEngine: false`, sem dependência forte de assets
3. **Dama** ou **Dominó** — primeiro jogo `requiresEngine: true` com peças reais, valida `AssetService`/`AssetLoader` de ponta a ponta
4. Jogos de carta simples (Crazy Eights, Rummy) antes dos mais complexos (Poker, Truco)
