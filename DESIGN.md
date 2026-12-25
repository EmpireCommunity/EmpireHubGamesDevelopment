---
name: Templates do EmpireHub
description: Mesa mínima e clara, e a página de desenvolvimento que faz o papel do hub.
colors:
  fundo: "#e8ecf1"
  casa: "#f8f9fc"
  linha: "#2a3142"
  tinta: "#1b2230"
  marca-x: "#3d2c7a"
  marca-o: "#a3231b"
  vitoria: "#e2dcf8"
  dev-fundo: "#14101c"
  dev-painel: "#1f1a29"
  dev-tinta: "#f4effa"
  dev-linha: "#3c334d"
typography:
  body:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1rem"
rounded:
  sm: "6px"
  md: "10px"
spacing:
  sm: "8px"
  md: "16px"
---

# Design System: Templates do EmpireHub

## Overview
Ponto de partida legível para quem vai trocar tudo. O visual é um exemplo, não uma regra: cada jogo escolhe o seu.
A mesa é clara; a página de desenvolvimento é escura, para não se confundir com o jogo.

## Colors
Papel frio, linhas azul-escuras, roxo para o X e vermelho para o O. A forma da marca distingue os jogadores, não só a cor.

## Typography
Fonte do sistema no navegador e fonte padrão do Godot: nenhum arquivo para baixar.

## Layout
Mesa centrada, com o estado acima do tabuleiro. O tabuleiro tem no máximo 420 px e cabe inteiro em 390×844 e 844×390.

## Shapes
Cantos de 6 px nas casas e botões e de 10 px no tabuleiro.

## Do's and Don'ts
- **Do** declarar toda cor como token.
- **Do** mostrar foco de teclado na hora e respeitar movimento reduzido.
- **Don't** usar HTML ou BBCode com nomes de jogadores.
