# Otimização

## Por onde começar

- A mesa demora a abrir? Meça o download e a inicialização.
- O toque demora a responder? Grave a jogada e confira o tempo na tela, na rede e nas regras.
- O aparelho esquenta enquanto espera? Veja se a mesa continua desenhando ou executando trabalho em repouso.

## Quando o jogo passa dos limites

Confira a [classe do seu jogo](peso-e-desempenho.md#qual-é-o-tamanho-do-seu-jogo). Para preparar um envio hoje, use os limites de Mesa. Comece pelo primeiro degrau que resolve seu problema. Meça de novo nas mesmas condições antes de subir.

| O que mudar | O que alivia | O que custa para quem joga |
|---|---|---|
| 1. Guarde só o estado necessário. | Identificadores de cartas e peças reduzem o JSON. Descartar o histórico já usado libera memória | A mesa pode fazer uma consulta local para descobrir qual imagem corresponde ao identificador |
| 2. Use eventos curtos. | O evento descreve a mudança. Envie a visão atual que o contrato pede para desenhar, entrar e reconectar | A tela precisa interpretar o evento e guardar o necessário até o fim do movimento |
| 3. Prepare tabelas de consulta. | Uma tabela preparada antes evita calcular repetidamente quais casas são vizinhas | Se a tabela for para o navegador, aumenta o download e ocupa memória. Uma tabela usada só nas regras fica no servidor |
| 4. Reduza os passos da simulação. | Separar os passos das regras dos pontos de animação reduz processamento e pode reduzir a mensagem | A animação pode interpolar pontos. Se reduzir a precisão das regras, teste colisões, empates e outros casos de fronteira |
| 5. Calcule uma vez e envie a trajetória. | A Sinuca calcula no servidor e manda o caminho, evitando enviar posições a cada quadro | A trajetória precisa chegar e ficar em memória enquanto a mesa reproduz o movimento |
| 6. Mostre uma prévia local. | Dá retorno rápido ao toque sem pedir ao servidor que desenhe a prévia | A mesa calcula o visual e deve corrigi-lo se a jogada for recusada. A intenção continua passando pelas regras do servidor |
| 7. Combine antes de transferir a simulação. | Simular no navegador e verificar no servidor só alivia o servidor se verificar for mais barato que recalcular | Pesa na CPU, na memória e na bateria do celular. Há custo de enviar e verificar o resultado calculado. O contrato atual não permite isso. Combine qualquer mudança antes de implementar |
| 8. Simplifique o jogo. | Menos peças ou efeitos simultâneos reduzem trabalho no servidor e na tela | O aparelho tem menos objetos para desenhar e animar |

As dicas locais podem destacar as ações legais que o servidor já enviou. Uma dica que exige uma busca pesada também custa processamento, mesmo sendo opcional.

## No Godot

- Reaproveite texturas, fontes e sons. Importe imagens perto do tamanho em que serão usadas. Um WebP pequeno no download pode ocupar muito na memória depois de decodificado. Conte todos os atlas ativos e também a troca de tema.
- Separe o fundo estático das peças móveis. Reaproveite o desenho do fundo até mudar o tamanho da tela ou o tema. O projeto atual usa `low_processor_mode`. Evite `_process` em nós sem trabalho enquanto a mesa espera.
- Use animações que terminam. Desative emissores decorativos ao final do efeito. No modo leve, reduza a resolução interna do canvas e a quantidade de partículas e luzes ativas. Preserve o texto, o foco, a área de toque e a leitura do resultado.
- Use **Debugger → Profiler** para achar scripts caros e **Debugger → Monitors** para contar nós, chamadas de desenho e memória de vídeo. Use esses números para investigar a cena e repita o percurso na exportação web. Ela tem custos diferentes. [Debugger do Godot 4.8](https://docs.godotengine.org/en/4.8/tutorials/scripting/debug/debugger_panel.html) · [Monitores de desempenho](https://docs.godotengine.org/en/4.8/classes/class_performance.html)

Em um script de `CanvasItem`, chame `destacar()` quando a seleção mudar. O exemplo evita reconstruir os comandos de desenho em quadros em que o destaque permanece igual. [CanvasItem no Godot 4.8](https://docs.godotengine.org/en/4.8/classes/class_canvasitem.html)

```gdscript
extends Node2D

@export var raio_do_destaque: float
var destacado := false

func destacar(ativo: bool) -> void:
    if destacado == ativo:
        return
    destacado = ativo
    queue_redraw()

func _draw() -> void:
    if destacado:
        draw_circle(Vector2.ZERO, raio_do_destaque, Color.YELLOW)
```

## Na web

- Carregue os recursos necessários para abrir a mesa. Deixe sons e efeitos que só aparecem mais tarde para quando forem necessários, sem atrasar o primeiro toque. Reduza a resolução de imagens e do canvas em modo leve.
- Atualize só as peças ou elementos que mudaram. Agrupe mudanças disparadas juntas num quadro. Em uma animação, peça o próximo quadro somente enquanto houver movimento. Calcule o avanço pelo tempo recebido em cada quadro.
- Um **Web Worker** pode manter a tela responsiva quando um cálculo visual longo ocupa a linha principal. Por exemplo, ele pode preparar muitos pontos para desenhar uma trajetória já autorizada. A página ainda recebe os pontos e atualiza a tela. O trabalho continua consumindo CPU e bateria, e copiar os dados aumenta tempo e memória. Use um worker quando esse custo compensar no perfil medido e quando o ambiente do jogo permitir. A exportação web do Godot usada aqui roda sem threads. [Web Workers na MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers) · [Exportação web no Godot 4.8](https://docs.godotengine.org/en/4.8/tutorials/export/exporting_for_web.html)

Suponha que `desenharMesa()` seja a função que atualiza seu canvas. Chame `pedirDesenho()` ao receber uma mudança. O exemplo junta os pedidos do mesmo quadro e deixa a mesa parada sem um laço de desenho. [requestAnimationFrame na MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)

```js
let desenhoPendente = false;

function pedirDesenho() {
  if (desenhoPendente) return;
  desenhoPendente = true;
  requestAnimationFrame(() => {
    desenhoPendente = false;
    desenharMesa();
  });
}
```

## Como medir em casa

1. **Prepare um percurso.** Abra a exportação. Entre na mesa, faça uma jogada comum e a mais pesada, reconecte e deixe a mesa parada. Repita como jogador e observador. Anote versão, aparelho, navegador, modo e qualidade gráfica.
2. **Meça a abertura.** No DevTools do Chromium, use **Network**. Limpe o registro e marque **Disable cache** para a primeira abertura. Anote o total transferido até a mesa estar pronta para jogar. Repita com o cache ligado e preenchido. Registre o tempo entre iniciar o carregamento e poder jogar. [Painel Network](https://developer.chrome.com/docs/devtools/network/reference)
3. **Simule um celular simples.** Ative a emulação de tela móvel. Use o perfil de rede Fast 4G e CPU **4×** mais lenta, perfil **escolhido** para repetir a referência do guia. Teste também em paisagem e no modo leve. Faça algumas repetições e registre a mediana e o pior caso. Se puder, repita em um celular real no Discord. A simulação não reproduz a GPU, o calor nem a bateria do aparelho. [Painel Performance](https://developer.chrome.com/docs/devtools/performance/reference)
4. **Grave a animação e a espera.** Em **Performance**, selecione o trecho da jogada e veja a faixa de quadros, as tarefas longas e o tempo gasto em scripts e renderização. Com a mesa parada, procure atividade recorrente. Anote quanto tempo deixou a cena aberta. Em um aparelho real, compare consumo e aquecimento em sessões iguais, com o mesmo brilho e a mesma rede.
5. **Compare a memória.** Anote a memória antes de abrir, durante a cena mais pesada, ao trocar de tema e após trocar de mesa. Separe heap JavaScript, memória linear WebAssembly e memória do processo. Para o orçamento de texturas, some as dimensões das imagens decodificadas vezes os bytes por pixel, acrescente os mipmaps e inclua imagens coexistentes. Anote o formato ou a estimativa usada. [Inspetor de memória do DevTools](https://developer.chrome.com/docs/devtools/memory-inspector)
6. **Teste as regras isoladas.** Faça partidas com sementes fixas e jogadas legais em cada modo. Descarte as primeiras execuções para aquecer. Cronometre `init`, `apply`, `legalIntents`, `publicView` junto de `seatView`, e `timeout` em estados de início, meio e fim. Calcule mediana, p99 e máximo. Conte bytes UTF-8 do JSON do estado, eventos, visão pública e visão de uma cadeira. Anote a proporção de atualizações acima da meta e meça à parte a ação mais pesada. Se medir a memória real por partida, compare o processo com e sem várias partidas no mesmo cenário e indique o que foi incluído.

---

**Próximo passo:** coloque suas medições no [modelo de PR](../07-enviar-um-jogo/pr-template.md) e confira o [checklist final](checklist.md).
