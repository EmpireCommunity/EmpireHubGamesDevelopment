# O que vai mudar

> **Planejado, ainda não construído.** Esta página conta para onde estamos indo, para você decidir o que fazer agora. Nada aqui funciona hoje, os nomes são provisórios e o plano ainda pode mudar. Não há data. O resto deste guia descreve o que vale **hoje**.

Está começando um jogo, talvez com a sua própria arte? Vá direto a [o que já dá para fazer](#o-que-já-dá-para-fazer-sem-perder-trabalho) e [o que é melhor esperar](#o-que-é-melhor-esperar).

## A ideia: TV, console e cartucho

- O **hub** é a TV: salas, perfis e as telas em volta do jogo.
- A **engine** é o console: um projeto público que roda os jogos e já sabe desenhar cartas, dados, peças e tabuleiros, com movimento, som e toque.
- O **seu jogo** é o cartucho: as regras e a lógica da mesa, num pacote pequeno.

Hoje, cada jogo traz a própria mesa inteira. A ideia é que ele passe a dizer **o que** está na mesa, e a engine cuide de **como** aquilo aparece.

## O que muda no código da mesa

O jogo vai pedir as peças por um **nome combinado**, a *chave*, em vez de abrir um arquivo de imagem. Por exemplo:

| Chave (provisória) | O que é | O que o jogo informa |
|---|---|---|
| `card.face` | uma carta de baralho | qual carta e onde ela fica |
| `die.d6` | um dado de seis lados | o número que o servidor sorteou |
| `piece.pawn` | um peão | de quem é e em que casa está |

O código ficaria mais ou menos assim (só para dar uma ideia, **não funciona hoje**):

```gdscript
put("minha-carta", "card.face", {"value": carta, "at": lugar})
roll("dado", numero_que_veio_do_servidor)
```

A **aparência** fica por conta do hub: se a pessoa escolheu um dado de mármore, ele aparece no seu jogo sem você mudar uma linha. A aparência nunca muda nem revela o valor de uma peça.

## E se o meu jogo tem arte própria?

**Arte própria continua permitida.** Se o seu jogo tem personagens, um tabuleiro diferente ou peças que a engine não conhece, elas vão dentro do seu pacote, como você desenhou. A diferença é que os cosméticos do hub não se aplicam a elas. Dá para misturar: um dado da engine em cima do seu tabuleiro, por exemplo.

## O que mais muda

- **Templates:** os dois serão refeitos para a engine. Os de hoje continuam aqui até lá.
- **Exportação:** hoje o seu projeto Godot é exportado inteiro. Depois, vai só o pacote do jogo, sem o motor junto.
- **Web (React, Phaser ou HTML/JS):** vem depois do Godot, com as mesmas chaves.
- **Jogos em tempo real** (plataforma, RPG): não fazem parte desta primeira etapa, que é de jogos por turnos.

## O que não muda

- As **regras** ficam em TypeScript e rodam só no servidor. Os sorteios também acontecem lá.
- A mesa continua sem decidir nada: mostra o que recebeu e envia a jogada.
- Quem não está com uma carta na mão não recebe o valor dela.
- O jogo precisa funcionar no celular e no computador, com toque e teclado, e sem depender só de cor ou de som.

## O que já dá para fazer sem perder trabalho

1. **Combine a ideia.** Comente na [issue #74](https://github.com/EmpireCommunity/EmpireHubGames/issues/74) ou abra uma issue: quem decide o que entra no hub é a equipe.
2. **Escreva as regras em português claro:** quantas pessoas jogam, o que se faz na vez, o que é segredo, como acaba, como se conta ponto e o que acontece se alguém sai no meio.
3. **Teste com papel e amigos.** É o jeito mais barato de descobrir se o jogo é bom.
4. **Programe as regras em TypeScript, com testes**, se você programa. Elas não dependem da mesa: veja [regras no servidor](03-o-contrato/regras-no-servidor.md). Antes de enviar, combine na issue.
5. **Desenhe a sua arte.** Guarde os originais em alta resolução (com camadas, se tiver), um arquivo por peça, com fundo transparente, e veja se dá para entender tudo na largura de um celular. Anote a origem do que não for seu.
6. **Desenhe as telas:** em pé (390×844) e deitado (844×390), com o que aparece na sua vez, na vez dos outros e no fim.
7. **Faça um protótipo no template** para sentir o jogo. Trate a mesa como rascunho: as ideias ficam, parte do código não.

> **Antes de enviar a sua arte, fale com a gente.** Hoje, o que entra no `EmpireHubGames` passa a valer sob a licença MIT, que permite a qualquer pessoa usar, mudar e vender. Estamos revendo isso para quem quer manter os direitos sobre a própria arte. Até lá, guarde os arquivos com você.

## O que é melhor esperar

- **O código final da mesa**, principalmente o que depende dos arquivos compartilhados de hoje (`godot/shared/` do EmpireHubGames) ou fala direto com a [ponte](03-o-contrato/ponte.md).
- **Refazer coisas comuns**, como baralho, dado, peão e pedra de dominó: a engine vai trazer essas peças prontas.
- **Ajuste fino** de exportação, peso do arquivo e efeitos de carregamento.
- **Uma mesa web para valer.**

Se for separar o seu código desde já, uma divisão ajuda muito: num arquivo, o que **lê** o que veio do servidor e decide o que está na mesa; em outro, o que **desenha**. O primeiro deve ser aproveitado quase inteiro.

## Como fico sabendo?

Esta página muda junto com o plano, e o [CHANGELOG](../CHANGELOG.md) registra cada mudança do guia. Quando a engine puder ser usada, o aviso no alto desta página sai e os capítulos são reescritos. Dúvidas: abra uma issue neste repositório.

---

**Próximo passo:** está começando agora? Vá para [1. Comece aqui](01-comece-aqui/README.md). Já tem a ideia? Veja [como propor](07-enviar-um-jogo/ideias.md).
