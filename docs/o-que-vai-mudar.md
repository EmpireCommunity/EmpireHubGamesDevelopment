# O que vai mudar

> **Plano aprovado em 29 de dezembro de 2026, ainda não construído.** A construção da nova engine começa em janeiro de 2027. Não há data de entrega. Os nomes desta página são provisórios, e detalhes ainda podem mudar. O resto do guia continua valendo **hoje**: você já pode testar a sua ideia, criar a arte e montar um protótipo no seu computador.

Está começando um jogo, talvez com a sua própria arte? Vá direto a [o que já dá para fazer](#o-que-já-dá-para-fazer-sem-perder-trabalho) e [o que é melhor esperar](#o-que-é-melhor-esperar).

## A ideia: TV, console e cartucho

- O **hub** é a TV: salas, perfis e as telas em volta do jogo.
- A **engine** é o console: um projeto público, com peças prontas (cartas, dados, peões, tabuleiros) para montar a mesa, já com movimento, som e toque.
- O **seu jogo** é o cartucho: a lógica da mesa e, se houver, a arte própria. As regras continuam no servidor.

Hoje, cada jogo novo traz a mesa inteira. A ideia é que ele passe a dizer **o que** está na mesa, e a engine cuide de **como** aquilo aparece.

## O que muda no código da mesa

O jogo vai pedir as peças por um **nome combinado**, a *chave*, em vez de abrir um arquivo de imagem. Por exemplo:

| Chave (provisória) | O que é | O que o jogo informa |
|---|---|---|
| `card.face` | uma carta de baralho | qual carta e onde ela fica |
| `die.d6` | um dado de seis lados | o número que o servidor sorteou |
| `piece.pawn` | um peão | de quem é e em que casa está |

O código ficaria mais ou menos assim (só para dar uma ideia: **não funciona hoje e pode mudar**, então não comece por aqui):

```gdscript
put("minha-carta", "card.face", {"value": carta, "at": lugar})
roll("dado", numero_que_veio_do_servidor)
```

A **aparência** fica por conta do hub. A proposta é que as peças prontas possam ganhar aparências diferentes nos jogos compatíveis, sem você mudar o código. O resultado do dado e o valor das cartas continuam vindo das regras do jogo, e a aparência nunca muda nem revela esse valor.

## E se o meu jogo tem arte própria?

**Arte própria continua permitida.** Se o seu jogo tem personagens, um tabuleiro diferente ou peças que a engine não conhece, elas vão dentro do seu pacote, como você desenhou. A diferença é que os cosméticos do hub não se aplicam a elas. Dá para misturar: um dado da engine em cima do seu tabuleiro, por exemplo. A arte própria conta no tamanho do jogo. Se ela passar do limite de Mesa, fale com a equipe antes de começar.

## O que mais muda

- **Templates:** o de Godot será refeito para a engine. O de hoje continua aqui até lá.
- **Exportação:** hoje a mesa em Godot é exportada junto com o motor. A ideia é que ela vire um pacote separado, bem menor. Você continua enviando os arquivos-fonte do jogo, e não um pacote pronto.
- **Web:** a primeira versão é para Godot; a integração web fica para uma etapa posterior. Hoje o template web roda no seu computador e serve para aprender e fazer protótipos.
- **Tipo de jogo:** a primeira etapa é para jogos **por turnos**, em que joga um de cada vez, como truco, xadrez ou pôquer. Jogos em tempo real, em que todos podem agir ao mesmo tempo, vêm depois, começando com um protótipo pequeno.

## O que não muda

- As **regras** são em TypeScript. Nas partidas do hub, é o servidor que confere as jogadas e faz os sorteios. No protótipo, o template roda as regras no seu navegador, para você testar.
- A mesa não decide nada: mostra o que recebeu e envia a jogada.
- Enquanto uma carta está escondida, só recebe o valor dela quem pode vê-la. Quando é revelada, a mesa mostra a todos.
- Jogos de Mesa precisam funcionar no celular e no computador, com toque e teclado, e sem depender só de cor ou de som. A proposta para as outras classes está no [guia de peso e desempenho](05-qualidade/peso-e-desempenho.md#qual-é-o-tamanho-do-seu-jogo).

## O que já dá para fazer sem perder trabalho

1. **Combine a ideia.** Procure o seu jogo na [issue #74](https://github.com/EmpireCommunity/EmpireHubGames/issues/74). Se alguém já sugeriu, reaja com 👍. Se for novo, comente quantas pessoas jogam, como se joga e quanto dura uma partida. Quem decide o que entra no hub é a equipe.
2. **Escreva as regras em português claro:** o que se faz na vez, o que é segredo, como acaba, como se conta ponto e o que acontece se alguém sai no meio. Para propor um jogo, isso basta.
3. **Teste com papel e amigos.** É o jeito mais barato de descobrir se o jogo é bom.
4. **Desenhe a sua arte.** Guarde os originais, com as camadas quando houver. Peça que se move fica melhor num arquivo só dela, com fundo transparente. Confira se dá para distinguir tudo na largura de um celular, e anote a origem e a licença do que não for seu.
5. **Desenhe as telas:** em pé (390×844) e deitado (844×390), com o que aparece na sua vez, na vez dos outros e no fim.
6. **Faça um protótipo.** Nunca programou? Siga [Seu primeiro jogo](00-do-zero/primeiro-jogo.md), no navegador. Já usa Godot? Siga a [primeira execução](01-comece-aqui/primeira-execucao.md). Trate a mesa como rascunho.
7. **Se você programa, escreva as regras em TypeScript, com testes.** Elas não dependem da mesa: veja [regras no servidor](03-o-contrato/regras-no-servidor.md). Combine com a equipe na issue antes de preparar um envio de código.

> **Antes de publicar a sua arte, fale com a gente.** O que entra no `EmpireHubGames` é publicado sob a licença MIT, que permite a qualquer pessoa usar, mudar e vender. Estamos revendo isso para quem quer outros termos para a própria arte. Até lá, mantenha os arquivos com você, fora de issues, forks e PRs públicos. Para mostrar a ideia, um rascunho ou uma imagem pequena basta.

## O que é melhor esperar

- **O código final da mesa** e a ligação dela com o hub, principalmente o que copia arquivos compartilhados dos jogos atuais ou fala direto com a [ponte](03-o-contrato/ponte.md).
- **Refazer peças comuns**, como baralho, dado, peão e pedra de dominó: a engine deve trazer as mais usadas prontas.
- **Ajuste fino** de exportação, tamanho do arquivo e carregamento.
- **Uma mesa web definitiva.**

No protótipo, separe as regras e os testes do código que desenha a mesa. Assim fica mais fácil trocar a mesa depois.

## O que vem primeiro

1. **Uma prova** com um dos jogos atuais, testada em celulares de verdade. Se algo não funcionar bem, o plano é revisto antes de seguir.
2. **Os jogos atuais**, um de cada vez.
3. **O guia e o template novos.** Jogos novos começam a usar a engine a partir daí.

## Como fico sabendo?

Acompanhe esta página e o [CHANGELOG](../CHANGELOG.md) do guia. Dúvidas sobre como começar: abra uma issue neste repositório.

---

Use os [limites e metas de Mesa](05-qualidade/peso-e-desempenho.md#limites-e-metas-de-mesa) para medir seu jogo hoje. Os valores provisórios serão revistos com a nova engine.

**Próximo passo:** está começando agora? Vá para [1. Comece aqui](01-comece-aqui/README.md). Já tem a ideia? Veja [como propor](07-enviar-um-jogo/ideias.md).
