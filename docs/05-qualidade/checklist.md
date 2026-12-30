# Checklist final antes do PR

Use esta lista para revisar um jogo da classe **Mesa** antes de enviar o pull request. Veja as [classes de jogo](peso-e-desempenho.md#qual-é-o-tamanho-do-seu-jogo) se sua ideia pede mais espaço ou outro ritmo de jogo.

Os caminhos são os da pasta do seu jogo.

## Regras (`rules/`)
- [ ] `src/index.ts` exporta `rules` conforme `GameRules`.
- [ ] Nenhuma chamada de I/O, rede, `Date` ou `Math.random` (sorteios só via `ctx.randomInt`).
- [ ] `State` é JSON puro e `apply` nunca altera o estado de entrada.
- [ ] `apply` nunca lança exceção em `intent` ruim (rejeita `NaN`, `Infinity`, floats indevidos e campos extras).
- [ ] Quando `result` não é `null`, toda jogada é recusada e `legalIntents` retorna `null`.
- [ ] `publicView` e `events` não contêm nenhuma informação secreta de nenhuma cadeira.
- [ ] `init` respeita `first` (ou falha de forma clara se `first` não estiver em `seats`).
- [ ] `timeout` e `forfeit` funcionam em todos os modos e quantidades de jogadores.
- [ ] `id` de cada modo é único e o `README.md` da pasta explica regras e pontuação (incluindo se menor placar vence).

## Mesa (`godot/` ou `web/`)
- [ ] Não decide regra, não sorteia nada e não guarda segredo de outro jogador.
- [ ] Trata nomes de jogadores como texto puro (nunca BBCode ou HTML).
- [ ] Trata mensagens malformadas ignorando-as sem travar.
- [ ] Funciona para observadores (`yourSeat: null`, `secret: null`).
- [ ] Não guarda nada em `user://`, `localStorage`, cookies ou IndexedDB.
- [ ] Web: nenhum `.html` em `web/`; usa só `window.EmpireBridge`.
- [ ] Web: sem `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval` nem `new Function`.
- [ ] Retrato com `animate: false` desenha direto, sem animação nem som.
- [ ] Envia `animated { seq }` somente depois que a animação daquele `seq` termina; o fim é disparado por `result`.
- [ ] Se usar `preview`, envia no máximo 5/s e só quando muda.
- [ ] Legível em `390×844` e `844×390`, girando no meio da partida sem quebrar.
- [ ] Texto com pelo menos 13 px e dois sinais além da cor.
- [ ] Funciona com toque, mouse e teclado (setas, Enter/Espaço, Esc, Tab).
- [ ] Respeita `reducedMotion`, `sfxVolume`/`musicVolume` (inclusive mudo) e `quality: "light"`.
- [ ] Parada, não desenha quadros (`low_processor_mode` / sem `_process` à toa).

## Qualidade, licenças e entrega
- [ ] Todos os assets são CC0 ou OFL (ou a licença foi combinada antes) e têm créditos registrados.
- [ ] Nenhuma marca comercial, logo ou arquivo copiado de outro jogo.
- [ ] Testes das regras passam.
- [ ] Testes Godot passam terminando com `OK` e sem linhas `ERROR:` / `SCRIPT ERROR:`.
- [ ] Exportação cabe nos [limites de Mesa](peso-e-desempenho.md#tabela-completa-de-mesa).
- [ ] Registrei as [medidas de desempenho](otimizacao.md#como-medir-em-casa) no PR e expliquei as metas que ficaram abertas.
- [ ] Página de desenvolvimento (`dev/`) testada com as jogadas do jogo (gravadas ou simuladas).
- [ ] `gitleaks git --pre-commit --staged --redact` retornou `no leaks found`.
- [ ] `README.md` do jogo atualizado e nenhum arquivo temporário ou segredo no diff.

---

**Próximo passo:** veja como trabalhar com IA ou sem IA em [6. Com IA e sem IA](../06-desenvolvimento/README.md).
