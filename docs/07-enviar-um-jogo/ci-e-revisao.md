# CI e revisão

Assim que você abre um pull request no `EmpireHubGames`, o GitHub Actions executa os workflows `manifest.yml` e `godot-export.yml`.

## O que o CI confere

| Verificação | O que exige para passar |
|---|---|
| **Game manifests** (obrigatório) | O [validador](../02-o-modulo/validador.md) aceita a pasta de todos os jogos |
| **Game manifests with rules** (obrigatório) | Os modos do `game.ini` batem com as regras, e os testes das regras passam (`pnpm test`) |
| **Testes Godot** | Roda `--import` e `res://tests/run_tests.gd`; falha se houver `ERROR:` ou `SCRIPT ERROR:` no log ou se a última linha não for `OK` |
| **Export web** | Gera `index.html`, `index.js`, `index.wasm` e `index.pck` com Godot `4.8-stable` (sem threads) e falha se houver `ERROR:` |
| **Pré-compressão Brotli** | Gera `index.wasm.br` e valida que descomprime de volta para `index.wasm` |
| **Limites de tamanho** | `index.pck` ≤ **2 MiB**, download com Brotli ≤ **9 MiB**, download com gzip ≤ **12 MiB** |
| **Varredura de segredos** | Executa `gitleaks git --redact --no-banner .` em todo o histórico do PR |

> Em push na branch `main`, o CI também guarda o `build/web` como artefato por 7 dias.

Mudanças nas regras de um jogo (`games/<id>/rules/`) precisam da aprovação de quem mantém o repositório.

## Quem revisa e o que é observado

Os mantenedores do `EmpireHubGames` e do contrato do EmpireHub revisam cada linha de cada PR antes do merge e podem recusar um jogo ou retirá-lo do ar depois. Observam principalmente:

1. **Segurança e pureza das regras:** nenhuma informação oculta vazando em `publicView`/`events`, validação estrita de `intent`, sorteio apenas via `ctx.randomInt`.
2. **Qualidade da mesa:** nomes como texto puro (sem BBCode), `low_processor_mode`, `animate: false`, observador, celular em retrato e paisagem, teclado e acessibilidade.
3. **Licenças e marcas:** nenhum asset sem crédito/licença aberta e nenhuma marca comercial de terceiros.
4. **Escopo enxuto:** um jogo ou correção por PR, sem arquivos desnecessários.

Se o CI ficar vermelho ou a revisão pedir ajustes, faça os commits novos na **mesma branch** (e envie novamente com `git push`): o PR atualiza sozinho e o CI roda de novo.

---

**Próximo passo:** entenda o que acontece depois do merge em [Depois do merge](depois-do-merge.md).
