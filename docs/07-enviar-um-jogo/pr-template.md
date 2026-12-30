# Modelo de pull request

Copie e preencha este modelo ao abrir seu pull request no `EmpireHubGames`. Veja as [classes de jogo](../05-qualidade/peso-e-desempenho.md#qual-é-o-tamanho-do-seu-jogo). Hoje só dá para enviar jogos da classe Mesa. Consulte os [limites e metas de Mesa](../05-qualidade/peso-e-desempenho.md#limites-e-metas-de-mesa) e veja [como medir](../05-qualidade/otimizacao.md#como-medir-em-casa).

```markdown
## Resumo

<!-- Em poucas linhas: que jogo, modo ou correção este PR entrega. -->

## Regras e modos

- `id` do jogo:
- Modos incluídos (`id` único, mínimo e máximo de lugares, times, relógio):
- Menor placar vence (`lowScoreWins`)? ( ) Não  ( ) Sim, explicar:
- Link para o `README.md` com as regras:

## O que foi testado

Num jogo web, apague as linhas do Godot.

- [ ] Web: `node tools/manifest/validate.ts games/<id>` respondeu `ok`
- [ ] `pnpm test` passou (testes das regras)
- [ ] Na pasta do jogo: `godot --headless --path godot --import`
- [ ] `godot --headless --path godot --script res://tests/run_tests.gd` terminou em `OK` sem linhas `ERROR:` ou `SCRIPT ERROR:`
- [ ] Exportação gerada dentro dos limites de Mesa. Inclua os tamanhos abaixo
- [ ] Página `dev/` aberta e testada em `390×844` e `844×390`
- [ ] Movimento reduzido (`?reduced`), observador e retrato (`animate: false`) conferidos
- [ ] `gitleaks git --pre-commit --staged --redact` retornou `no leaks found`

## Desempenho

- Classe do jogo (Mesa para envio hoje):
- Exportação ou pacote e tamanhos em bytes (bruto e comprimido):
- Primeira mesa com cache vazio e quente (tempos, transferência, aparelho e perfil):
- Jogada mais pesada e repouso (FPS, memória, texturas, nós/partículas e CPU):
- Regras por modo (p99 e maior tempo de jogada e timeout, estado em bytes e tamanho/frequência das mensagens):
- Metas ainda abertas e como foram medidas:

## Assets, licenças e marcas

- [ ] Nenhum asset novo adicionado **OU** todos são CC0 ou OFL e têm os créditos registrados
- [ ] Nenhuma marca registrada, logo ou texto/arte copiado de jogo comercial

## Capturas (opcional, muito útil)

<!-- Cole capturas em 390×844 e 844×390 da página dev/?bare. -->

## Pendências conhecidas

<!-- Liste qualquer limitação que ficou para um próximo PR. -->
```

---

**Próximo passo:** saiba o que acontece após abrir o PR em [CI e revisão](ci-e-revisao.md).
