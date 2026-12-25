# Sem IA: caminho manual completo

Primeira vez programando? Faça antes o [Par ou Ímpar, passo a passo](../00-do-zero/primeiro-jogo.md).

Você não precisa de nenhum assistente, plugin ou MCP para criar um jogo excelente para o EmpireHub. Todo o fluxo foi pensado para ser claro, previsível e operado só com o editor da sua escolha e o terminal.

## 1. Prepare o ambiente

Siga o guia do seu sistema em [1. Comece aqui](../01-comece-aqui/README.md) (Godot 4.8-stable + templates web, Node.js 26, pnpm, Git, Python 3 e gitleaks).

## 2. Leia o contrato antes de abrir o editor

Separe 15 minutos para ler o capítulo [3. O contrato](../03-o-contrato/README.md). Isso evita retrabalho com `publicView` vs `seatView`, `seq`, `newTurn.delayMs` e `animate: false`.

## 3. Comece de um jogo pequeno que já funciona

Para um jogo novo, copie um dos [templates](../../templates/README.md): eles rodam sozinhos e o `README.md` de cada um traz os comandos.

Para ver um jogo maior, no repositório público `EmpireHubGames`, o menor jogo completo é a **dama**:

- Regras: `games/checkers/rules/`
- Mesa Godot: `godot/checkers/`
- Cenários gravados: `godot/dev/recorded-checkers.js`
- Testes: `godot/tests/run_tests.gd`

Use essa pasta como referência de organização, estilo e testes.

## 4. Implemente em ordem segura

1. **Regras primeiro (`rules/`):** escreva `src/index.ts` exportando `rules` (`GameRules`) e um `README.md` curto com as regras e pontuação.
2. **Testes das regras (`src/rules.test.ts`):** cubra jogadas válidas, ilegais, `intent` ruim, segredos, `timeout`, `forfeit` e `result`.
3. **Mesa (`godot/`):** crie o `model.gd` (funções puras que leem `view`, `events` e `secret` e devolvem `{}` se algo vier malformado) e a cena que desenha, anima e emite `intent` e `animated`.
4. **Página de desenvolvimento:** atualize `dev/index.html` do seu jogo para fazer o papel do hub com as suas jogadas. (Só os jogos que já fazem parte do EmpireHub usam o mapa `SCENES` de `godot/main.gd`.)

## 5. Teste tudo à mão pelo terminal

Rode na pasta do seu jogo.

```bash
# Importar recursos e rodar testes Godot
godot --headless --path godot --import
godot --headless --path godot --script res://tests/run_tests.gd 2>&1 | tee test.log
grep -qE '^(SCRIPT )?ERROR:' test.log && echo "FALHOU" || grep -qx OK test.log

# Exportar para a web e conferir tamanho de index.pck (limite: 1 MiB)
mkdir -p build/web
godot --headless --path godot --export-release Web ../build/web/index.html
ls -lh build/web/

# Abrir a página de desenvolvimento
node dev/server.mjs
```

No navegador, abra `http://127.0.0.1:8000/dev/`, ative o modo celular do DevTools (`390×844` e `844×390`), teste `?reduced`, navegue só com o teclado e olhe as mensagens enviadas no `<pre>` de log embaixo da tela.

> **Se quiser usar os scripts de verificação do `godot-claude-kit` sem IA:** veja a seção "Uso direto pelo terminal" em [Kit `hibi/godot-claude-kit`](godot-claude-kit.md).

## 6. Confira segredos e checklist

```bash
gitleaks git --pre-commit --staged --redact
```

Depois passe item por item no [Checklist final](../05-qualidade/checklist.md) antes de abrir o PR.

---

**Próximo passo:** aprenda a enviar o seu jogo em [7. Enviar um jogo](../07-enviar-um-jogo/README.md).
