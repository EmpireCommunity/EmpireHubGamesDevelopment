# 0. Do zero: para quem nunca programou

> **Vem mudança por aí.** O exercício deste capítulo continua valendo. O jeito de fazer a mesa de um jogo vai mudar no futuro. Leia [O que vai mudar](../o-que-vai-mudar.md).

Aqui você instala o necessário, roda um jogo da velha no seu computador e muda algo nele que aparece na tela. Leva cerca de dez minutos, mais o tempo de baixar os programas. Não precisa saber programar.

## O que você pode enviar hoje

| O quê | Como |
|---|---|
| **Uma ideia de jogo** | Um comentário na [issue #74](https://github.com/EmpireCommunity/EmpireHubGames/issues/74): qual jogo, quantas pessoas, como se joga. **Só a ideia já é uma contribuição completa** |
| Arte (desenhos, sons) | Junto da ideia, se forem seus ([licenças](../05-qualidade/licencas-e-marcas.md)) |
| Uma mesa (a tela do jogo) | O caminho para jogos novos ainda não está aberto. Quem escreve as regras ainda está sendo decidido |

Uma **issue** é uma conversa pública no GitHub; para comentar você precisa de uma conta gratuita. Tudo o que vem abaixo serve para experimentar e aprender no seu computador.

## Cinco palavras

| Palavra | O que é |
|---|---|
| arquivo | Um documento no computador. Um jogo é um conjunto de arquivos de texto, imagem e som |
| pasta | Onde os arquivos ficam guardados |
| terminal | Uma janela onde você digita ordens em vez de clicar |
| comando | Uma ordem digitada no terminal, confirmada com `Enter` |
| servidor | Um programa que fica ligado entregando o jogo ao navegador |

## 1. Instale duas coisas

Só estas duas. Não precisa de Git nem de Godot.

1. **Node.js 26**, que liga o jogo no seu computador: baixe o instalador em [nodejs.org](https://nodejs.org/) e aceite as opções sugeridas.
2. **Visual Studio Code**, para mudar arquivos: [code.visualstudio.com](https://code.visualstudio.com/).

## 2. Baixe este guia

Abra [a página do guia no GitHub](https://github.com/EmpireCommunity/EmpireHubGamesDevelopment), clique no botão verde **Code** e depois em **Download ZIP**. Extraia o ZIP: vai aparecer uma pasta chamada `EmpireHubGamesDevelopment-main`.

## 3. Abra a pasta e o terminal

1. No VS Code: **File > Open Folder** (Arquivo > Abrir Pasta). Entre em `EmpireHubGamesDevelopment-main`, depois `templates`, e escolha `web-minimal`.
2. À esquerda aparecem os arquivos; um clique abre.
3. No menu, **Terminal > New Terminal** (Terminal > Novo Terminal). O terminal abre embaixo, já na pasta certa.

Confira o Node:

```bash
node --version
```

A resposta começa com `v26`. Se o comando não for reconhecido, feche o VS Code, abra de novo e tente outra vez.

## 4. Ligue o jogo

```bash
node dev/server.mjs
```

O comando é o mesmo no Windows, no macOS e no Linux. A resposta é `Abra http://127.0.0.1:8000/dev/`, e o terminal fica ocupado: é assim mesmo, o servidor está ligado. Abra o endereço no navegador e clique numa casa do tabuleiro. Você é o X, e o computador responde.

Para desligar, clique no terminal e aperte `Ctrl+C`. Desligue antes de ligar outro jogo. Se aparecer que a porta está ocupada, rode o comando que a mensagem sugere.

## 5. Sua primeira mudança

Escolha um caminho. Os dois chegam ao mesmo lugar.

### Sem IA

1. No VS Code, abra `web/style.css`. Procure a linha `--bg: #e8ecf1;` (é a cor do fundo), troque por `--bg: #ffe8b0;` e salve (`Ctrl+S`; no macOS, `Cmd+S`).
2. Abra `web/index.js`. Procure `"Sua vez"`, troque o texto dentro das aspas por `"Joga aí"` e salve. Não apague as aspas.
3. No navegador, recarregue a página (`F5`).

O fundo fica amarelo e o aviso muda. Se a tela ficou em branco ou parada, desfaça com `Ctrl+Z` no editor, salve e recarregue.

### Com IA

1. Abra um assistente de IA de conversa (qualquer um que você já use).
2. No VS Code, abra `web/style.css`, copie tudo e cole na conversa, depois deste pedido:

> Este é o CSS de um jogo da velha. Deixe o fundo amarelo claro. Mude só o necessário, devolva o arquivo inteiro e diga qual linha mudou. Não sei programar.

3. Apague o conteúdo do arquivo, cole a resposta, salve e recarregue o navegador.
4. Não funcionou? Diga à IA exatamente o que você viu na tela. Para voltar atrás, `Ctrl+Z`.

Nunca cole senhas ou chaves numa conversa. Para programas de IA que mexem nos arquivos sozinhos, veja [6. Com IA e sem IA](../06-desenvolvimento/README.md).

## E agora?

- **Faça o seu primeiro jogo, passo a passo, sem IA:** [Par ou Ímpar](primeiro-jogo.md).
- Ou mude mais coisas no jogo da velha: a cor do X (`--mark-x`) e a do O (`--mark-o`), o texto de vitória (`"Você venceu!"`).

---

**Próximo passo:** [Seu primeiro jogo, sem IA](primeiro-jogo.md).
