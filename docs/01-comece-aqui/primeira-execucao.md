# Primeira execução: um jogo rodando no seu computador

Tudo o que você precisa está neste repositório. O template web pede só o Node 26 e um navegador; o Godot vem depois.

## 1. Baixe este guia

Sem Git: no GitHub, **Code > Download ZIP** ([capítulo 0](../00-do-zero/README.md)). Com Git:

```bash
git clone https://github.com/EmpireCommunity/EmpireHubGamesDevelopment.git
cd EmpireHubGamesDevelopment
```

## 2. Rode o jogo da velha na web

```bash
cd templates/web-minimal
node dev/server.mjs
```

Abra `http://127.0.0.1:8000/dev/` e jogue: você é o X, um adversário simples responde. Para parar o servidor, aperte `Ctrl+C` no terminal. Se a porta estiver ocupada, rode o comando que a mensagem sugere.

## 3. Rode o mesmo jogo no Godot

Precisa do Godot 4.8 com os modelos de exportação ([Linux](instalar-linux.md), [macOS](instalar-macos.md), [Windows](instalar-windows.md)). Siga o [`README.md` do template Godot](../../templates/godot-minimal/README.md).

## 4. Faça o seu

Copie um template e troque o que for do jogo da velha: [Como começar um jogo novo](../../templates/README.md).

## Depois: os jogos que já existem

Para ver jogos maiores funcionando, o repositório público [`EmpireHubGames`](https://github.com/EmpireCommunity/EmpireHubGames) tem os oito atuais e uma página em `godot/dev/` com jogadas gravadas. Os comandos estão no `README.md` dele.

---

**Próximo passo:** entenda como regras, segredos e ponte conversam em [3. O contrato](../03-o-contrato/README.md).
