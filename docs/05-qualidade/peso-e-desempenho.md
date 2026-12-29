# Peso e desempenho

> **Vem mudança por aí.** A exportação e os limites de tamanho vão mudar no futuro. Leia [O que vai mudar](../o-que-vai-mudar.md).

Jogos no Discord abrem rápido se o download for pequeno, especialmente no celular em dados móveis.

## Limites automáticos no CI (projeto Godot)

O workflow `.github/workflows/godot-export.yml` do `EmpireHubGames` mede e **reprova o PR** se qualquer limite abaixo for ultrapassado:

| Medida | Limite |
|---|---|
| `index.pck` (como gerado no export) | **2 MiB** (`2 097 152` bytes) |
| Download total com `index.wasm.br` (Brotli) | **9 MiB** (`9 437 184` bytes) |
| Download total com gzip (sem Brotli) | **12 MiB** (`12 582 912` bytes) |

Como o `index.pck` é somado entre **todos** os jogos do projeto Godot, seja econômico:

- Prefira desenhar tabuleiros, peças e molduras em código ou shader.
- Reaproveite a fonte e os sons já incluídos no projeto em vez de adicionar arquivos novos.
- Quando precisar de imagem, use WebP comprimido (ex.: qualidade `0.8`) para texturas maiores e PNG sem perda só para elementos pequenos.
- Exclua `tests/` e `dev/` do export (o `godot/export_presets.cfg` já exclui `tests/*` e `godot/dev/.gdignore` mantém a pasta fora).

## Limites de um jogo novo

Um jogo novo, em `games/<id>/`, terá limites próprios: pacote `.pck` ≤ **1 MiB** (Godot); na web, ≤ **2 MiB**, ≤ **1 MiB** comprimido com gzip e até **50 arquivos**. O [validador](../02-o-modulo/validador.md) confere os limites da web; o do `.pck` **ainda não é conferido**.

## Parado, não desenhe quadros (`low_processor_mode`)

O projeto Godot do `EmpireHubGames` usa `low_processor_mode`: **um quadro só é desenhado quando algo muda**. Isso economiza bateria e evita aquecer o celular.

- Não use lógica que dependa de rodar algo em todo frame (`_process` contínuo).
- Use `Tween` para animações ou chame `queue_redraw()` apenas enquanto houver mudança visual.
- Para partes estáticas (fundo de mesa, tabuleiro fixo), desenhe **uma única vez** em uma textura (no `EmpireHubGames`, via `res://baked.gd`) e só refaça quando o tamanho da tela mudar.

## Modo leve (`quality: "light"`)

O hub pode enviar `quality: "light"` na mensagem `settings` para celulares mais fracos. Quando ausente, vale a qualidade alta.

- A troca deve acontecer na hora, sem recarregar o jogo.
- No modo leve, reduza a densidade máxima do canvas (ex.: no máximo `1,5` pixel do canvas por pixel da página) e simplifique efeitos decorativos mais caros (partículas, luz extra, brasão animado).
- Informação essencial, texto nítido, anel de resultado e som continuam iguais.

---

**Próximo passo:** evite problemas jurídicos em [Licenças e marcas](licencas-e-marcas.md).
