# Enviar um jogo novo, passo a passo

Há um caminho só: issue, fork, branch, uma pasta, pull request.

Palavras: **issue** é uma conversa pública sobre o repositório; **fork** é a sua cópia dele no GitHub; **branch** é uma linha de trabalho separada da principal (`main`); **pull request** (PR) é o pedido para juntar o seu trabalho.

> **Atenção:** testar, importar ou abrir o jogo de outra pessoa executa o código dela: faça isso num contêiner ou máquina virtual.

## 1. Avise antes

Comente na [issue #74](https://github.com/EmpireCommunity/EmpireHubGames/issues/74): qual jogo, quantas pessoas, como se joga. Quem escreve o código das regras (você ou a equipe) **ainda está sendo decidido**; a resposta diz se a pasta `rules/` vai no seu PR.

## 2. Faça o fork

Com uma conta no GitHub, abra [EmpireHubGames](https://github.com/EmpireCommunity/EmpireHubGames) e clique em **Fork**.

## 3. Crie a branch

Troque `<seu-usuario>` pelo seu nome no GitHub e `palitos` pelo `id` do seu jogo.

```bash
git clone https://github.com/<seu-usuario>/EmpireHubGames.git
cd EmpireHubGames
git checkout -b feat/game-palitos
```

## 4. Coloque a pasta do jogo

Copie para `games/palitos/` só isto: `game.ini`, `cover.webp`, `README.md`, `rules/`, `godot/` ou `web/`, e `dev/`. Não leve `build/`, `.gitignore`, `AGENTS.md` nem `CLAUDE.md`. Depois rode o que o CI vai rodar, na raiz do EmpireHubGames ([pnpm](https://pnpm.io/installation) necessário; veja o [validador](../02-o-modulo/validador.md)):

```bash
pnpm --dir tools/manifest install --frozen-lockfile --ignore-scripts
pnpm install --frozen-lockfile --ignore-scripts
node tools/manifest/validate.ts games/palitos
node tools/manifest/validate.ts --with-rules games/palitos
pnpm test
```

## 5. Faça o commit e envie

```bash
git add games/palitos
git status                                   # só arquivos de games/palitos/
gitleaks git --pre-commit --staged --redact  # precisa dizer: no leaks found
git commit -m "feat(games): add palitos"
git push -u origin feat/game-palitos
```

## 6. Abra o pull request

No seu fork, clique em **Compare & pull request**, confira que o destino é a `main` de `EmpireCommunity/EmpireHubGames`, e cole o [texto do PR](pr-template.md) preenchido.

Para corrigir algo depois, faça outro commit na mesma branch e `git push`: o PR se atualiza sozinho.

---

**Próximo passo:** [o que o CI confere e quem revisa](ci-e-revisao.md), depois [o que acontece após o merge](depois-do-merge.md).
