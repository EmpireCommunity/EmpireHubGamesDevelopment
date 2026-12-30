# Peso e desempenho

O EmpireHub é online: muitas mesas jogam ao mesmo tempo, em computadores e em celulares simples. Um jogo pesado demora a abrir, esquenta o aparelho e gasta bateria. Regras lentas atrapalham também as **outras** mesas, porque o servidor é o mesmo para todos.

Por isso vale olhar para duas coisas antes de começar: quanto o jogo pesa para quem joga e quanto trabalho ele dá ao servidor.

## Qual é o tamanho do seu jogo?

- **Mesa** — cartas, tabuleiro e dados, com jogadas curtas e pouco para baixar. Todos os jogos de hoje são Mesa.
- **Médio** — estratégia por turnos, civilização ou aventura, com mais mapas, imagens ou sons para baixar.
- **Grande** — plataforma, RPG de ação ou tiro isométrico, com cenários maiores ou ação que continua entre as jogadas.

Hoje, um jogo de Mesa baixa inteiro antes de abrir. A proposta para as outras classes é **baixar em partes**: primeiro o que você precisa para começar a jogar; o resto chega durante o jogo, antes de aparecer na tela.

> **Médio e Grande são proposta.** Os números ainda não foram medidos e essas classes ainda não são aceitas pelo CI (as verificações automáticas) nem pela engine atual. Os limites podem mudar. Hoje só dá para enviar jogo da classe **Mesa**. Antes de construir um Médio ou Grande, fale com a equipe na [issue #74](https://github.com/EmpireCommunity/EmpireHubGames/issues/74).

| | Mesa | Médio (**proposta**) | Grande (**proposta**) |
|---|---|---|---|
| Para começar a jogar (sem os cerca de 7 MB da engine) | 1 MiB | 10 MB | 25 MB |
| Total, baixado em partes | 1 MiB | 40 MB | 150 MB |
| Memória da engine no navegador (WebAssembly) | 160 MB | 300 MB | 500 MB |
| Quadros por segundo no computador | mínimo 30 | mínimo 30 | mínimo 30, meta 60 |
| Celular simples | precisa rodar | precisa rodar no modo leve | pode ser só para computador, e quem joga é avisado antes |
| Servidor | trabalha só quando alguém joga | trabalha só quando alguém joga | trabalha o tempo todo, num processo só dele |

Olhe cada linha separadamente. Um jogo de cartas pode ser **Mesa** nas regras e, com 4 MB de ilustrações próprias no pacote, **Médio** no tamanho. Hoje esse pacote passa do limite de 1 MiB para envio. Fale com a equipe antes de começar.

No servidor compartilhado, uma jogada de **Médio** tem as mesmas metas e o mesmo limite de **Mesa**: meta de 10 ms numa jogada comum e de 15 ms numa jogada com simulação, limite de 50 ms. O servidor compartilhado tem o mesmo tempo para calcular a jogada, mesmo quando o jogo tem mais conteúdo. A tabela de tempos do servidor compartilhado não vale para **Grande**, que rodaria em um processo próprio. Seus números virão de um protótipo que ainda precisa ser feito.

## Limites e metas de Mesa

Busque a **meta**. Se o jogo ultrapassar o **limite**, ele precisa de ajustes antes de entrar. A revisão barra o que ainda não tem checagem automática.

| O que medir | Meta | Limite |
|---|---:|---:|
| Download da primeira mesa | 8,5 MB | 9 MiB |
| Abertura no celular simples simulado | 20 s | 30 s |
| Memória da engine no navegador | 100 MB | 160 MB |
| Imagens do jogo na memória | 24 MB | 48 MB |
| Animação no celular em modo leve | 30 FPS | 20 FPS no mínimo |
| Mesa parada | 0 quadros | Sem desenho contínuo |
| Cálculo de uma jogada no servidor | 10 ms | 50 ms |
| Atualização enviada ao jogador | 2 KiB | 16 KiB com trajetória |

No computador, a meta de Mesa é de 60 FPS. Veja na tabela completa os valores de abertura e animação. Uma animação precisa alcançar pelo menos o mínimo de FPS. A mesa parada pode redesenhar o relógio ao mudar o segundo. Para o cálculo da jogada, vale o tempo em que terminam 99 de cada 100 jogadas; 1 ms é um milésimo de segundo.

## Tabela completa de Mesa

A origem indica como definimos os valores. **Medido** é o que apareceu no teste. **Escolhido** é um orçamento do projeto. **Provisório** indica que vamos rever o valor com a [nova engine](../o-que-vai-mudar.md). MB e MiB são unidades diferentes. Anote os bytes para comparar.

| Medida | Meta | Limite | Origem | Quem confere |
|---|---|---|---|---|
| Download da primeira mesa com Brotli | 8,5 MB | 9 MiB na exportação compartilhada | Provisório, de medição | Revisão da meta e CI da exportação |
| Exportação compartilhada sem Brotli | — | 12 MiB na estimativa com gzip | Escolhido | CI da exportação |
| Pacote Godot compartilhado (`index.pck`) | — | 2 MiB | Escolhido | CI da exportação |
| Pacote Godot de um jogo novo | 500 KB | 1 MiB | Escolhido | Revisão da meta e CI dos jogos da comunidade |
| Pasta `web/` de um jogo novo | — | 50 arquivos, 2 MiB brutos e 1 MiB em gzip | Escolhido | Validador no CI |
| Abertura no computador, cache vazio | 6 s | 10 s | Provisório, de medição | Revisão |
| Abertura no celular simples simulado, cache vazio | 20 s | 30 s | Provisório, de medição | Revisão |
| Memória da engine (WebAssembly) | 100 MB | 160 MB | Provisório, de medição | Revisão |
| Texturas reportadas pelo motor, tela móvel densa | 100 MB | 150 MB | Provisório, de medição | Revisão |
| Arte decodificada do jogo, incluindo mipmaps e troca de tema | 24 MB | 48 MB | Provisório, de medição | Revisão |
| Nós ativos na cena | 150 | 500 | Provisório, de medição | Revisão |
| Chamadas de desenho por quadro | 1.000 | 2.000 | Provisório, de medição | Revisão |
| Partículas vivas | 0 em repouso, 200 num efeito | 500 | Escolhido | Revisão |
| Quadros em repouso | 0, ou 1 por segundo para o relógio | Sem desenho contínuo | Escolhido, de medição | Revisão |
| Animação no computador | 60 FPS | Mínimo de 30 FPS | Escolhido | Revisão |
| Animação em celular simples no modo leve | 30 FPS | Mínimo de 20 FPS | Escolhido | Revisão |
| Jogada comum no servidor (p99 de `apply`) | 10 ms | 50 ms | Escolhido, de medição | Revisão |
| Jogada com simulação (p99 de `apply`) | 15 ms | 50 ms | Escolhido, de medição | Revisão |
| Fim do prazo da vez (p99 de `timeout`) | 2 ms | 20 ms | Escolhido, de medição | Revisão |
| Estado da partida em JSON | 4 KiB | 64 KiB | Escolhido, de medição | Revisão da meta e servidor para o limite |
| Eventos, visões, ações legais e prévia das regras | — | 64 KiB por saída | Escolhido | Servidor |
| Atualização do servidor para o jogador, em JSON | 2 KiB | 16 KiB quando inclui trajetória | Escolhido, de medição | Revisão |
| Mensagem do jogo para o hub | — | 2 KiB | Escolhido | Ponte do hub |
| Mensagens recebidas na sala por conexão | — | 10/s por padrão | Escolhido | Servidor |
| Prévia de jogada | Só quando mudar | 5/s | Escolhido | Revisão |
| Atraso antes de iniciar o relógio da próxima vez | — | 30 s | Escolhido | Servidor |
| Trabalho das regras em repouso | Só em ações e prazos da sala | Sem laço contínuo | Escolhido | Revisão |

O p99 representa o tempo em que terminam cerca de **99%** das chamadas da amostra. Uma jogada lenta segura todas as mesas, porque o servidor compartilhado por todas as partidas executa uma chamada de regras de cada vez.

Os tamanhos de atualização incluem a visão e os eventos públicos ou o complemento de uma cadeira. Ao medir o tráfego real, inclua também o histórico que chegar e os bytes do protocolo. A mensagem no sentido jogo → hub tem um limite próprio.

### De onde vêm os números

- **Abertura e download.** Na versão de entrega do Truco, a primeira mesa baixou **8,47 MB medidos** e abriu em **5,5 s medidos** no computador e **19,2 s medidos** no celular simulado. Com cache quente, o celular simulado abriu em **11,7 s medidos**. São medianas de **três execuções medidas** por cenário. Para simular um celular simples, escolhemos Fast 4G e CPU **4×** mais lenta. As metas arredondam esses tempos, com alguns segundos de folga até os limites. O CI mede a soma estimada da exportação compartilhada.
- **Pacotes.** Os pacotes separados de Capote, Truco e Dominó ocuparam **24 a 94 KB medidos** antes da compressão de rede, com a arte comum fora deles. A meta de um jogo novo deixa espaço para arte própria dentro do limite de pacote. Os tetos da exportação compartilhada e da pasta web contêm o peso do conjunto e a quantidade de arquivos pedidos.
- **Memória e desenho.** No ensaio dos jogos atuais, o pico de WebAssembly ficou entre **69,7 e 100,5 MB medidos**. Truco excedeu a meta de memória no perfil móvel instrumentado. No mesmo ensaio, as texturas ocuparam **37,4 a 99,7 MB medidos** na tela de celular e **18,3 a 41,5 MB medidos** no computador. As cenas tiveram **44 a 125 nós medidos** e **84 a 888 chamadas de desenho medidas** por quadro. Os tetos deixam margem para telas densas e cenas mais complexas.
- **Imagens e partículas.** Um atlas de cartas ocupou **19,8 MB medidos** com mipmaps. O orçamento de arte reserva margem para outras imagens e para a troca de tema. A medição do motor inclui as texturas da cena. As animações mais pesadas dos nossos jogos não usam **nenhuma** partícula. Reservamos espaço para efeitos curtos.
- **Repouso e animação.** Na janela de **10 s escolhida** para observar a espera, Xadrez desenhou **10 quadros medidos** para atualizar o relógio. Damas desenhou **um quadro isolado medido** em algumas rodadas. As demais mesas ficaram paradas. O ensaio usou uma exportação com depuração e renderização por software. Ela baixou **8,63 MB medidos** por abertura. Para metas de carregamento, usamos a versão de entrega. As metas de FPS dão margem para manter o toque responsivo em telas mais lentas.
- **Regras.** Medimos **8 jogos, 17 modos e 3.005 partidas completas**, com sementes fixas. O maior p99 de uma jogada comum foi **5,17 ms medidos** no Xadrez. A Sinuca ficou entre **6,59 e 10,72 ms medidos** no p99. O maior p99 de `timeout` foi **0,75 ms medido** em Damas Perde-Ganha. Todos ficaram dentro das metas de tempo. Os tetos se aplicam ao p99. Veja o pior caso também para investigar travadas. O ensaio mediu as regras fora da sala, antes de incluir serialização, rede e banco.
- **Estado e atualizações.** O maior estado foi de **3.683 bytes medidos** no Xadrez Relâmpago. Só a Sinuca passou da meta de tamanho, em **40,1% medidos** das atualizações do Bola 8, **33,0% medidos** do Bola 9 e **22,2% medidos** da Regra Brasileira. A maior atualização foi de **8.404 bytes medidos** no Bola 8. O limite de trajetória deixa margem para a quantidade de pontos de tacadas longas. A ponte, o limite de frequência da sala e o teto do relógio contêm rajadas e esperas entre jogadas.

### O que ainda não medimos

- Em celulares reais, FPS, uso de CPU em repouso, bateria e aquecimento.
- Memória do navegador após muitas trocas de jogo e memória retida por partida no servidor.

## Quem faz o quê

| No navegador de quem joga | No servidor compartilhado por todas as partidas |
|---|---|
| Desenhar a mesa e mostrar as jogadas legais que recebeu. Tocar som, animar, prever o visual de uma ação e mostrar prévias. | Validar a intenção, aplicar as regras, fazer os sorteios, guardar mãos secretas e decidir o resultado. |

Quem joga pode alterar o código que roda no próprio navegador. Por isso, o servidor confere cada jogada e dá a palavra final. Toda cadeira e todo observador recebem o mesmo resultado oficial.

Na **Sinuca**, o servidor calcula a tacada uma vez. Ele envia a trajetória das bolas e a mesa reproduz o movimento. O navegador gasta CPU e GPU com a animação e usa memória para guardar a trajetória durante a reprodução. Uma tacada longa também aumenta a mensagem.

Num jogo inventado de entregas, o servidor decide qual caminho uma peça pode seguir e em que casa ela chega. O navegador interpola a posição entre as casas e desenha uma seta quando a pessoa passa o dedo. A seta e o movimento são trabalho local. O destino confirmado vem do servidor.

## Antes de abrir o PR

- [ ] Anote bytes brutos e comprimidos da exportação. Confira se o pacote do jogo cabe nos limites de Mesa.
- [ ] Registre a primeira mesa com cache vazio e quente. Em jogo, grave uma animação pesada, uma reconexão e um período com a mesa parada.
- [ ] Teste o modo leve num perfil móvel simulado e, se possível, num celular simples. Anote FPS, memória, texturas, objetos ativos e atividade em repouso.
- [ ] Meça as regras em todos os modos, incluindo `apply`, `timeout`, o tamanho do estado e as maiores mensagens. Guarde p99, pior caso e o cenário que o produziu.
- [ ] Confirme que as regras reagem a jogadas e prazos. Envie a prévia só quando mudar. Mostre o resultado recebido do servidor.
- [ ] Coloque as medidas e as metas que ficaram abertas no [modelo de PR](../07-enviar-um-jogo/pr-template.md). Para o restante, siga o [checklist final](checklist.md).

---

**Próximo passo:** veja como reduzir o peso e medir em casa em [Otimização](otimizacao.md).
