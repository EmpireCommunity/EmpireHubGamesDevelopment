# Como testar

Testar bem protege o comportamento do jogo sem travar mudanças futuras.

> **Atenção:** testar, importar ou abrir o jogo de outra pessoa executa o código dela: faça isso num contêiner ou máquina virtual.

## 1. Regras em TypeScript (`rules/src/rules.test.ts`)

Foque os testes no que realmente importa:

- **Regras puras:** jogadas válidas, jogadas ilegais, condições de vitória, empate e pontuação.
- **Validação de entrada:** `intent` malformado, campos desconhecidos, `NaN`, `Infinity`, float onde se espera inteiro, jogada fora da vez e jogada depois que `result` já existe.
- **Segredos:** confirme que `publicView` e `events` **nunca** contêm cartas ou informações privadas de uma cadeira.
- **Determinismo:** usando um `ctx.randomInt` fixo nos testes, a mesma sequência de jogadas sempre produz o mesmo resultado.
- **`timeout` e `forfeit`:** teste todos os casos (2 jogadores, 3–4 jogadores, times, mão fechada etc.).
- **Bugs reais:** para cada bug encontrado, adicione um teste de regressão.

> **Evite:** testes dependentes do relógio real ou `sleep`, snapshots gigantes da estrutura inteira, ou dezenas de testes repetindo o mesmo caminho só trocando um número (use testes parametrizados).

Num jogo feito a partir dos [templates](../../templates/README.md), rode (Node 26, nada a instalar):

```bash
node --test rules/src/rules.test.ts
```

No EmpireHubGames, o CI roda os testes das regras de todos os jogos, o seu inclusive, com o Vitest. Para fazer o mesmo, na raiz:

```bash
pnpm install --frozen-lockfile --ignore-scripts
pnpm test
```

Por isso o teste dos templates começa escolhendo quem o roda (`process.env.VITEST`): mantenha essas linhas, ou o CI dirá `No test suite found`.

## 2. Cena Godot em modo headless

Na pasta do seu jogo (os mesmos comandos valem na raiz do `EmpireHubGames`), rode os testes com `godot --headless` (após `--import` num checkout novo):

```bash
godot --headless --path godot --import
godot --headless --path godot --script res://tests/run_tests.gd
```

Saída real observada neste guia:

```text
Godot Engine v4.8.stable.official.6b1d9928d - https://godotengine.org
...
OK
```

**Atenção:** o Godot pode retornar código de saída `0` mesmo quando um script falha ao carregar. Sempre verifique no log que:

1. não existe nenhuma linha começando com `ERROR:` ou `SCRIPT ERROR:`;
2. a última linha é exatamente `OK`.

Para conferir o mesmo que o CI em um único comando bash:

```bash
godot --headless --path godot --script res://tests/run_tests.gd 2>&1 | tee test.log
grep -qE '^(SCRIPT )?ERROR:' test.log && echo "FALHOU" || grep -qx OK test.log
```

## 3. Export web e página de desenvolvimento

```bash
mkdir -p build/web
godot --headless --path godot --import
godot --headless --path godot --export-release Web ../build/web/index.html
node dev/server.mjs            # no EmpireHubGames: python3 -m http.server --bind 127.0.0.1 8000
```

Abra `http://127.0.0.1:8000/dev/` na pasta do seu jogo (no `EmpireHubGames`, `/godot/dev/`) e confira:

- seu jogo abre nos cenários gravados (incluindo observador, jogada recusada, reconexão com `animate: false` e fim de partida);
- as proporções `390×844` e `844×390` (use `?bare` e o modo celular do DevTools do navegador);
- movimento reduzido ligado (`?reduced`);
- navegação por teclado (setas, Enter, Esc, Tab);
- o tamanho de `build/web/index.pck` está abaixo de **1 MiB** num jogo novo.

## Ver como num celular

Uma janela estreita no computador **não basta**: celulares têm vários pixels físicos para cada pixel da página, e um erro nisso deixa o texto minúsculo só no aparelho.

1. Abra a página de desenvolvimento no Chrome ou no Edge e aperte `F12` (no macOS, `Cmd+Option+I`): é o **DevTools**.
2. Aperte `Ctrl+Shift+M` (no macOS, `Cmd+Shift+M`) para o modo de dispositivo.
3. Escolha um celular na lista do topo (ex.: iPhone 12 Pro, 390×844) e recarregue a página. Gire com o botão de rotação para ver deitado.
4. O texto precisa ficar legível e os botões confortáveis para o dedo.

No Godot, o template já acerta a densidade com esta linha no `_ready` da mesa. **Não a apague:**

```gdscript
get_window().content_scale_factor = maxf(1.0, DisplayServer.screen_get_scale())
```

**A porta 8000 está ocupada?** O servidor avisa e sugere outro comando (ex.: `node dev/server.mjs 8010`).

## 4. Varredura de segredos antes de commitar

Antes de cada commit, rode o `gitleaks` no que está staged:

```bash
gitleaks git --pre-commit --staged --redact
```

Saída esperada: `no leaks found`.

---

**Próximo passo:** faça a revisão rápida final com o [Checklist](checklist.md).
