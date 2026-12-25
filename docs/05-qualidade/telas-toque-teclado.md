# Telas, toque, teclado e acessibilidade

O EmpireHub abre dentro do Discord em computadores e celulares, em retrato e em paisagem.

## Tamanhos obrigatórios para testar

Teste sempre pelo menos estas duas proporções no navegador (além de uma janela larga de computador):

- **Celular em pé (retrato):** `390 × 844`
- **Celular deitado (paisagem):** `844 × 390`

Dicas práticas:

- Mantenha a ação principal e a mão do jogador dentro da **área segura**, longe das bordas e da faixa de interface do hub.
- Estenda o fundo até a borda total do canvas para não sobrar faixa vazia ou preta em telas mais largas ou mais altas.
- Girar o celular no meio de uma partida ou de uma animação de fim não pode quebrar o layout nem interromper o estado.

## Toque e mouse

- Áreas clicáveis/tocáveis confortáveis para o dedo (não dependa de passar o mouse por cima: *hover* não existe no celular).
- Envie a intenção **somente** quando for a vez do jogador e não houver outra intenção pendente.
- Se a jogada for recusada (`rejected`), devolva visualmente a peça/carta ao lugar e dê um retorno claro e rápido (por exemplo, um leve balanço de 160 ms + som `refused`).
- Nunca prenda o toque da tela por mais de 400 ms com animações desnecessárias antes de devolver o controle.

## Teclado

Quem joga no computador (ou usa leitor de tela/navegação por teclado) deve conseguir jogar sem mouse:

- **Setas:** movem o foco apenas entre opções válidas oferecidas pelo servidor (nunca em casas vazias ou inválidas).
- **Enter ou Espaço:** seleciona e confirma a jogada.
- **Esc:** desiste da seleção atual.
- **Tab:** sai do jogo de volta para a interface do hub (no `export_presets.cfg` do `EmpireHubGames`, eventos de `Tab` já são isolados para não travar dentro do Godot).
- Mostre o foco com contorno de alto contraste (claro e escuro), só depois da primeira tecla; um toque na tela esconde o foco de teclado.

## Movimento reduzido (`reducedMotion`)

Quando o hub manda `reducedMotion: true` em `settings`:

- Nada desliza, treme ou se repete.
- As peças, cartas, marcas e palavras aparecem **direto no estado final**.
- O áudio continua respeitando o volume normalmente.

---

**Próximo passo:** confira os limites de tamanho e desempenho em [Peso e desempenho](peso-e-desempenho.md).
