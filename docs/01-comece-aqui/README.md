# 1. Comece aqui

> **Vem mudança por aí.** O jeito de fazer a mesa de um jogo vai mudar no futuro. Antes de começar um jogo novo, leia [O que vai mudar](../o-que-vai-mudar.md).

Este capítulo explica o que é o EmpireHub, como um jogo se encaixa nele, qual tecnologia escolher e como preparar o seu computador para rodar um jogo localmente.

**Só vai usar a web?** Para começar bastam o Node 26 e um editor, como no [capítulo 0](../00-do-zero/README.md): as páginas de instalação abaixo, com Godot e Git, ficam para depois.

## Páginas deste capítulo

| Página | Pergunta que responde |
|---|---|
| [Godot ou web](godot-ou-web.md) | Qual caminho escolher para a parte visual do meu jogo? |
| [Instalar no Linux](instalar-linux.md) | Como preparar o ambiente no Linux? |
| [Instalar no macOS](instalar-macos.md) | Como preparar o ambiente no macOS? |
| [Instalar no Windows](instalar-windows.md) | Como preparar o ambiente no Windows? |
| [Primeira execução](primeira-execucao.md) | Como sair do zero e jogar localmente usando a página de desenvolvimento? |

## O que é o EmpireHub e como um jogo entra nele?

O EmpireHub é uma plataforma de jogos em grupo que abre dentro do Discord como uma Activity. A plataforma cuida de tudo o que é comum a todos os jogos: login, salas, cadeiras, observadores, fila, relógio, reconexão e resultado.

Um jogo entra nesse sistema dividido em **duas peças independentes**:

1. **Regras (`rules/`)**: código em TypeScript puro que roda **somente no servidor**. Elas validam cada jogada, sorteiam cartas ou dados, escondem informações privadas e dizem quando a partida acabou.
2. **Mesa (`godot/` ou `web/`)**: o que o jogador vê e toca no navegador. Ela apenas **desenha** o que o servidor manda e **envia a intenção** da jogada.

```text
Jogador toca na mesa
        │
        ▼  intent (JSON)
  Ponte (window.EmpireBridge)
        │
        ▼
  Hub → Servidor (roda as regras)
        │
        ▼  view pública + secret só do dono + events
  Ponte → Mesa anima e avisa "animated"
```

Hoje um jogo novo chega como ideia, arte, mesa e descrição das regras. Se o código das regras será enviado por você ou escrito pela equipe **ainda está sendo decidido**. Vale a pena escrevê-las como mostra o [capítulo 3](../03-o-contrato/README.md): com testes, elas são a descrição mais exata que existe.

Regra de ouro: **a mesa nunca decide quem ganhou, nunca sorteia nada e nunca recebe a mão de outro jogador**.

Os oito jogos atuais do EmpireHub (dominó, damas, sinuca, truco, xadrez, ludo, capote e Duno - Last Card) usam exatamente esse modelo.

## Palavras que aparecem no guia

| Palavra | O que é |
|---|---|
| Activity | Um aplicativo que abre dentro de uma chamada do Discord |
| hub | A parte do EmpireHub em volta do jogo: salas, cadeiras, relógio e resultado |
| regras (`rules`) | O código que decide o que vale; roda no servidor |
| mesa | A tela do jogo, que desenha e recebe o toque |
| ponte | O objeto `window.EmpireBridge`, por onde a mesa e o hub trocam mensagens |
| `intent` | O pedido de jogada que a mesa envia |
| `view` | O estado que todos podem ver |
| `secret` | O que só o dono de uma cadeira pode ver, como a mão de cartas |
| observador | Quem assiste sem estar sentado |
| headless | Rodar um programa sem abrir janela |

---

**Próximo passo:** escolha a tecnologia da sua mesa em [Godot ou web](godot-ou-web.md).
