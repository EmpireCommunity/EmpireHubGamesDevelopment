# Prompts de exemplo

Estes prompts funcionam em qualquer assistente de IA. Adapte o nome do jogo, as regras e os caminhos para o seu caso.

## 1. Desenhar e escrever as regras do servidor

> Leia `docs/03-o-contrato/regras-no-servidor.md` e `docs/03-o-contrato/visao-e-segredos.md`.
> Crie as regras do jogo `<nome>` em TypeScript puro (pacote `@empirehub/rules-<id>`), seguindo a interface `GameRules`.
> Modos: `<modo-1>` (`<min>` a `<max>` lugares, relógio `<turn/bank>`).
> Regras do jogo: `<resumo curto das regras e pontuação>`.
> Requisitos obrigatórios: sem `Date`, sem `Math.random` (use só `ctx.randomInt`), `State` em JSON puro, nunca mutar `state`, rejeitar `intent` ruim sem lançar exceção, nada oculto em `publicView` ou `events`.
> Escreva testes cobrindo jogadas legais, ilegais, `intent` malformado, vazamento de segredos, `timeout`, `forfeit` e determinismo.

## 2. Criar a mesa Godot

> Leia `docs/03-o-contrato/ponte.md`, `docs/05-qualidade/visual-e-som.md` e `docs/05-qualidade/telas-toque-teclado.md`.
> Crie a cena Godot para `<id>` consumindo apenas as mensagens da ponte (`table`, `update`, `preview`, `rejected`, `result`, `settings`) e enviando `intent` e `animated`.
> A mesa não decide regras. Desenhe nomes como texto puro (nunca BBCode).
> Respeite `low_processor_mode` (anime com `Tween` ou `queue_redraw`), `reducedMotion`, `sfxVolume`, `quality: "light"`, observador (`yourSeat: null`) e retrato (`animate: false`).
> Garanta layout legível em `390×844` e `844×390`, toque confortável e navegação por teclado (setas, Enter, Esc, Tab).

## 3. Página de desenvolvimento e testes

> Atualize a página `dev/index.html` do jogo para fazer o papel do hub, cobrindo início, minha vez, jogada recusada, observador, reconexão (`animate: false`) e fim de partida (vitória, derrota e empate).
> Escreva testes headless verificando leitura das mensagens, layouts em `390×844` e `844×390` e ao menos um `update` completo na cena.
> Rode `godot --headless --path godot --import` e `godot --headless --path godot --script res://tests/run_tests.gd`, mostrando a saída final do log (tem que terminar em `OK` sem nenhuma linha `ERROR:` ou `SCRIPT ERROR:`).

## 4. Revisão antes do PR

> Revise as minhas mudanças contra `docs/05-qualidade/checklist.md`.
> Procure especialmente: vazamento de informação oculta em `publicView`/`events`, falha de validação em `apply`, texto de usuário em BBCode/HTML, dependência de `_process` contínuo, asset sem licença registrada e tamanho de `build/web/index.pck`.
> Não altere arquivos ainda; liste cada achado com `arquivo:linha` e o risco real.

---

**Próximo passo:** conheça o caminho manual completo em [Sem IA: caminho manual](sem-ia.md).
