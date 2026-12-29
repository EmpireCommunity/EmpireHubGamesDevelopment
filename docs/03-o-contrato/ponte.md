# A ponte (`window.EmpireBridge`)

> **Vem mudança por aí.** No futuro, a engine falará com a ponte no lugar do seu jogo. Leia [O que vai mudar](../o-que-vai-mudar.md).

A mesa do jogo roda dentro de um `<iframe>`. Toda comunicação com o hub passa por um único objeto: `window.EmpireBridge`.

```ts
interface EmpireBridge {
  subscribe(receive: (json: string) => void): void;
  send(json: string): void;
}
```

Todas as mensagens são **strings JSON** com o campo `"v": 1`. O hub guarda mensagens em fila até a mesa chamar `subscribe`.

## Como conectar no Godot

Não escreva a ponte. Copie a pasta [`godot/bridge/`](https://github.com/EmpireCommunity/EmpireHubGames/tree/main/godot/bridge) do EmpireHubGames (`bridge.gd` e `messages.gd`), que já vem no [template Godot](../../templates/godot-minimal/README.md), e **não altere os dois arquivos**. Só eles falam com o navegador: nenhum outro arquivo do jogo pode citar `JavaScriptBridge`.

```gdscript
const Bridge := preload("res://bridge/bridge.gd")
var _bridge: Node

func _ready() -> void:
	_bridge = Bridge.new()
	add_child(_bridge)
	_bridge.received.connect(_on_message) # só chegam mensagens já conferidas
	_bridge.start() # assina e envia "ready"

func _on_message(message: Dictionary) -> void:
	print(message["type"])
```

Para responder, use `_bridge.send_intent(seq, jogada)`, `send_preview(seq, previa)`, `send_animated(seq)` e `send_error(texto)`.

No `export_presets.cfg` da web, o `html/head_include` entrega `window.EmpireBridge` à página do jogo antes de o motor iniciar. O template já traz essa linha.

O jogo só pode usar `window.EmpireBridge`. Não use `window.parent`, rede, armazenamento do navegador nem janelas novas: o hub não oferece isso a um jogo. O hub ainda não recebe jogos novos por este caminho.

Regras para todo jogo novo:

- **Jogo web:** você envia um script de entrada (`web/index.js`, um módulo), um `web/style.css` opcional e imagens ou sons. **Não envie nenhum `.html`** nem um `.svg` para abrir como página: a página é do hub e só tem `<div id="root"></div>`, e `window.EmpireBridge` já vem pronto nela.
- **Bibliotecas e outros scripts:** todo `.js` e `.mjs` é carregado como módulo. Traga com `import`; um script clássico não roda, então uma biblioteca precisa vir como módulo ES.
- **Monte a tela com `createElement`, `textContent` e `append`.** Não use `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval` nem `new Function`: no hub eles falham.
- **O jogo não guarda nada:** não use `user://`, `localStorage`, cookies nem IndexedDB. Tudo o que precisa voltar depois de recarregar vem no `update` do servidor.

## Tabela de mensagens (`v: 1`)

| Direção | `type` | Campos | Para que serve |
|---|---|---|---|
| jogo → hub | `ready` | nenhum | Avisa que a mesa carregou e está pronta para receber mensagens |
| hub → jogo | `load` | `gameId`, `mode` | Troca a cena para o jogo e o modo escolhidos |
| hub → jogo | `table` | `yourSeat` (ou `null`), `seats: [{ seat, name, connected, bankMs }]`, `turnSeats`, `turnMsLeft` | Atualiza quem está sentado, nomes, conexão e tempo |
| hub → jogo | `update` | `seq`, `view`, `events`, `secret` (ou `null`), `animate` (`false` em retrato inicial/reconexão) | Entrega o estado novo e os eventos para animar |
| jogo → hub | `intent` | `seq`, `intent` (objeto) | Envia a jogada do usuário referente ao último `seq` recebido |
| hub → jogo | `rejected` | `seq`, `code` | Avisa que o servidor recusou a jogada (`not_your_turn`, `illegal_move`, `bad_intent`, `stale` etc.) |
| jogo → hub | `preview` | `seq`, `preview` (objeto) | Envia prévia da jogada em preparação (máx. 5/s, só quando muda) |
| hub → jogo | `preview` | `seq`, `seat`, `preview` | Entrega a prévia de outro jogador (o hub descarta se o `seq` não for o atual) |
| jogo → hub | `animated` | `seq` | Avisa que a animação daquele `seq` terminou (o hub pode abrir a janela de resultado) |
| hub → jogo | `result` | `result` (`MatchResult`) | Avisa que a partida terminou |
| hub → jogo | `settings` | `sfxVolume`, `musicVolume`, `reducedMotion` (opcional `quality`: `"light"` ou `"high"`; sem o campo vale `"high"`) | Ajusta áudio, movimento reduzido e modo leve |
| jogo → hub | `error` | `message` (texto, máx. 200 caracteres) | Reporta erro fatal de leitura/estado na mesa |

## Validação e limites

O hub valida **toda** mensagem que vem do jogo e ignora o que falhar:

- precisa ser string JSON com no máximo **2 KB**;
- precisa ser um objeto com `v: 1` e um `type` conhecido da tabela acima;
- não pode ter campos extras desconhecidos;
- `seq` deve ser inteiro não-negativo;
- `intent` e `preview` devem ser objetos;
- `error.message` é limitado a 200 caracteres e exibido sempre como **texto puro** (nunca HTML).

A mesa também deve validar o que recebe e **ignorar** mensagens malformadas, além de tratar nomes de jogadores sempre como texto puro (nunca BBCode ou HTML).

## O que a ponte não traz

As mensagens não trazem token de sessão, ID do Discord nem segredo de outra cadeira. Cadeiras, controles do anfitrião e janela de resultado são da interface do hub: a mesa cuida só do jogo.

---

**Próximo passo:** veja como funcionam tempo e turnos em [Relógios e turnos](relogios-e-turnos.md).
