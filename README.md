# EmpireHubGamesDevelopment

> **Vem mudança por aí.** O jeito de fazer a mesa de um jogo vai mudar: os jogos passarão a rodar numa engine pública. Está planejado, ainda não existe. Antes de começar um jogo novo, leia [O que vai mudar](docs/o-que-vai-mudar.md).

Guia público e completo para quem vai criar um jogo para o **EmpireHub**, mesmo sem nunca ter visto o projeto antes e sem acesso ao repositório privado da plataforma.

## O que é o EmpireHub em três linhas

O EmpireHub é uma plataforma de jogos em grupo que roda dentro do Discord (como uma Activity) e também no navegador em desenvolvimento. Cada jogo tem **duas peças**: as **regras** em TypeScript puro (que rodam só no servidor) e a **mesa** (o visual que roda no navegador e apenas desenha o que o servidor manda). A mesa nunca decide quem ganhou nem guarda segredos de outros jogadores.

## Qual caminho seguir?

- **Godot (recomendado):** caminho usado pelos oito jogos atuais do EmpireHub. Exporta para a web e fala com o hub por uma ponte simples (`window.EmpireBridge`).
- **Web (React, Phaser ou HTML/JS puro):** possível no modelo de contrato. *Ainda não existe* o runtime web integrado no hub.

Veja a comparação completa em [Godot ou web](docs/01-comece-aqui/godot-ou-web.md).

## Mapa da documentação

| Capítulo | Pergunta que responde | Estado |
|---|---|---|
| [0. Do zero](docs/00-do-zero/README.md) | Nunca programei: o que dá para enviar, como mudar algo na tela em dez minutos e como fazer o primeiro jogo? | Disponível |
| [1. Comece aqui](docs/01-comece-aqui/README.md) | O que é o EmpireHub, como instalar as ferramentas e rodar seu primeiro jogo? | Disponível |
| [2. O módulo](docs/02-o-modulo/README.md) | Como fica a pasta do jogo, cada campo do `game.ini` e o validador? | Disponível |
| [3. O contrato](docs/03-o-contrato/README.md) | Como as regras, os segredos, a ponte, os relógios, os lugares e os resultados funcionam? | Disponível |
| [4. Templates executáveis](templates/README.md) | Onde copiar um jogo mínimo em Godot e outro na web que já rodam? | Disponível (`game.ini` no hub e runtime web: **Ainda não existe**) |
| [5. Qualidade](docs/05-qualidade/README.md) | Quais são os padrões de visual, som, celular, acessibilidade, [peso e desempenho](docs/05-qualidade/peso-e-desempenho.md), licenças e testes? | Disponível |
| [6. Com IA e sem IA](docs/06-desenvolvimento/README.md) | Como usar `vibecoding-devtools`, `discord-dev` e `hibi/godot-claude-kit`, ou fazer tudo à mão? | Disponível |
| [7. Enviar um jogo](docs/07-enviar-um-jogo/README.md) | Como abrir fork/PR, passar no CI, ser revisado e ver seu jogo entrar no hub? | Disponível |
| [O que vai mudar](docs/o-que-vai-mudar.md) | O que muda com a engine pública, o que já dá para fazer e o que é melhor esperar? | Página disponível; a engine está planejada |

## Onde achar ideias de jogos

As sugestões da comunidade ficam na [issue #74 do EmpireHubGames](https://github.com/EmpireCommunity/EmpireHubGames/issues/74). Veja também [`ideas/README.md`](ideas/README.md).

## Licença

Veja [`LICENSE`](LICENSE). Este repositório é público: nunca envie segredos, tokens, dados pessoais ou assets com licença restritiva.

---

**Próximo passo:** nunca programou? Comece por [0. Do zero](docs/00-do-zero/README.md). Já programa? Vá para [1. Comece aqui](docs/01-comece-aqui/README.md).
