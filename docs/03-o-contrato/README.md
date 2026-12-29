# 3. O contrato

> **Vem mudança por aí.** As regras continuam em TypeScript, no servidor; a parte da mesa vai mudar no futuro. Leia [O que vai mudar](../o-que-vai-mudar.md).

Este capítulo descreve a **interface pública** entre o servidor do EmpireHub, o hub e a mesa do seu jogo. Seguindo este contrato, qualquer jogo funciona dentro da mesma sala genérica da plataforma, sem criar servidor, protocolo de rede ou tela de lobby próprios.

## Páginas deste capítulo

| Página | Pergunta que responde |
|---|---|
| [Regras no servidor](regras-no-servidor.md) | Como implementar a interface `GameRules` em TypeScript puro? |
| [Visão e segredos](visao-e-segredos.md) | Como evitar que informações ocultas cheguem a outros jogadores ou observadores? |
| [A ponte (`window.EmpireBridge`)](ponte.md) | Quais mensagens entram e saem da mesa (`v: 1`) e o que cada campo significa? |
| [Relógios e turnos](relogios-e-turnos.md) | Como funcionam relógio por turno, banco de tempo, `newTurn.delayMs`, turno compartilhado e `timeout`? |
| [Lugares, bots e reconexão](lugares-bots-reconexao.md) | Como o jogo lida com cadeiras, times, observadores, desconexão, ausências, desistência e bots? |
| [Resultados e séries](resultados-e-series.md) | Como encerrar uma partida, pontuar (incluindo `lowScoreWins`) e suportar melhor de 3/5? |
| [Prévia de jogada (`preview`)](preview.md) | Como mostrar em tempo real onde o oponente está mirando ou preparando a jogada? |

## O fluxo em uma figura

```text
  Mesa (Godot ou Web)
     │  intent { seq, intent }   /   preview { seq, preview }
     ▼
  Hub (valida o envelope, repassa para a sala)
     │
     ▼
  Servidor (chama rules.apply / rules.preview)
     │  publicView + events      → todos os clientes e observadores
     │  seatView + legalIntents  → somente o dono de cada cadeira
     ▼
  Hub (envia "update" pela ponte)
     │
     ▼
  Mesa anima os eventos e responde "animated" { seq }
```

---

**Próximo passo:** comece por [Regras no servidor](regras-no-servidor.md).
