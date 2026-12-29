# Visual e som

> **Vem mudança por aí.** Cartas, dados e peças comuns, com os seus sons, virão prontos de uma engine pública. Arte própria continua permitida. Leia [O que vai mudar](../o-que-vai-mudar.md).

O objetivo é que qualquer pessoa entenda **quem está jogando, o que dá para fazer agora e o que acabou de acontecer** em poucos segundos, mesmo em uma tela pequena de celular e sem som.

## Regras gerais de visual

- **Legibilidade em primeiro lugar:** texto nunca menor que **13 px** reais na tela. Alto contraste entre peças, tabuleiro, cartas e fundo.
- **Dois sinais, nunca só cor:** quem tem daltonismo precisa distinguir tudo pela forma, símbolo ou texto (por exemplo, naipes com silhueta própria, símbolos diferentes nas cores de um jogo de descarte, ícones diferentes em peões de ludo).
- **Nomes de jogador são entrada de usuário:** desenhe sempre como **texto puro**, nunca como BBCode (`RichTextLabel` com BBCode ligado) ou HTML. Corte nomes longos com reticências na largura disponível para não quebrar a frase de vitória.
- **Uma informação, um lugar:** evite repetir placar, relógio e aviso da vez em vários cantos da tela ao mesmo tempo.
- **Sem clima de cassino:** evite clarões, brilhos exagerados e confete solto. O movimento deve explicar o que aconteceu (uma carta deslizando, uma captura pousando, uma jogada recusada voltando ao lugar).

## Exemplo (não é regra): a mesa de madeira do EmpireHub

> **Isto é apenas um exemplo** da linguagem visual usada nas mesas atuais do EmpireHub (começando pelo truco e avançando para as outras). O seu jogo pode ter o estilo próprio que combinar melhor com a mecânica dele, desde que respeite legibilidade, acessibilidade e desempenho.

Na direção visual "A mesa de madeira":

- **Ideia central:** uma mesa de madeira de verdade, à tarde, perto de uma janela. Cartas, peças e tabuleiro pousam nela; palavras ficam em bilhetes de papel e ações são blocos pintados.
- **Luz consistente:** uma única fonte de luz no alto à esquerda. Todas as sombras caem para a direita e para baixo: em repouso `(2, 2)` e, para algo elevado a altura `h`, `(0,65 h, 0,61 h)`.
- **Matéria:** texturas assadas/fotografadas em tamanho pequeno (como carvalho na mesa, bordo e nogueira em tabuleiros), nunca madeira desenhada por código frame a frame.
- **Movimento com peso:** sem pulos nem confete. No fim da partida, a peça decisiva assenta na mesa, o papel com o resultado entra e (na vitória) recebe um carimbo; na derrota, desce sem pancada; no empate, as peças se afastam por igual.
- **Peças em cinza:** valete, dama e rei são bustos legíveis mesmo em escala de cinza na largura de uma mão no celular. No ludo, discos com símbolos próprios no lugar de peões finos que se confundem vistos de cima.

Os detalhes técnicos e arquivos dessa linguagem ficam em `DESIGN.md` e `godot/shared/wood/README.md` no repositório público `EmpireHubGames`.

## Regras gerais de som

- **O mudo não esconde informação:** alguém jogando sem áudio precisa entender tudo só pela imagem.
- **Respeite `sfxVolume` e `musicVolume`:** recebidos pela mensagem `settings` da ponte. Em `0`, pare imediatamente o que estiver tocando.
- **Não toque som ao começar a vez:** o hub já cuida do aviso de vez.
- **Um som só no fim da partida:** vitória, derrota ou empate, sem som de ponto empilhado junto.
- **Só anime e toque som com `animate: true`:** num retrato de entrada ou reconexão (`animate: false`), fique em silêncio.
- **Reaproveite a biblioteca existente:** no `EmpireHubGames`, `godot/shared/sounds.gd` já traz sons normalizados (CC0) com limite de vozes e prioridade (`button`, `deal`, `draw`, `card`, `tile`, `piece`, `ball`, `rail`, `knock`, `dice`, `strike`, `pocket`, `capture`, `refused`, `tick`, `call`, `points`, `round`, `win`, `loss`, `tie`).

---

**Próximo passo:** ajuste tamanho de tela, toque e teclado em [Telas, toque, teclado e acessibilidade](telas-toque-teclado.md).
