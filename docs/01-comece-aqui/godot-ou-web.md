# Godot ou web: qual caminho escolher?

> **Vem mudança por aí.** Os dois caminhos vão passar por uma engine pública, primeiro em Godot e depois na web. Leia [O que vai mudar](../o-que-vai-mudar.md).

As **regras do servidor** são sempre em TypeScript puro. O que você escolhe é a tecnologia da **mesa** (a parte visual que roda no navegador).

| Critério | Godot 4.8 (recomendado) | Web (React, Phaser ou HTML/JS puro) |
|---|---|---|
| Status no hub | Em uso nos 8 jogos atuais | **Ainda não existe** o runtime web no hub |
| Exportação | Web sem threads (HTML5 + WebAssembly) | Bundle estático (HTML/JS/CSS) |
| Física e animação 2D | Prontas no motor (`Tween`, shaders, cenas) | Você escolhe a biblioteca (CSS, Canvas, Phaser etc.) |
| Comunicação com o hub | `window.EmpireBridge`, pela pasta [`godot/bridge/`](../03-o-contrato/ponte.md), pronta | `window.EmpireBridge` direto em JavaScript |
| Testes sem tela | `godot --headless` | Vitest / navegador headless |
| Limite de um jogo novo (**Ainda não existe** no hub) | Pacote `.pck` ≤ 1 MiB | ≤ 2 MiB, ≤ 1 MiB comprimido com gzip e até 50 arquivos |

## Recomendação prática

- **Comece com Godot** se quer criar um jogo que entre no EmpireHub hoje, com mesas de cartas, tabuleiro, peças animadas ou shaders, reaproveitando o padrão visual e a infraestrutura já existentes no repositório `EmpireHubGames`.
- **Escolha web** apenas se estiver planejando um jogo muito simples em HTML/CSS/React/Phaser ou preparando um protótipo para quando o runtime web do hub existir (**Ainda não existe**).

Nos dois casos, o contrato de mensagens (`window.EmpireBridge`, versão `v: 1`) e o formato das regras em TypeScript são os mesmos.

---

**Próximo passo:** instale as ferramentas no seu sistema: [Linux](instalar-linux.md), [macOS](instalar-macos.md) ou [Windows](instalar-windows.md).
