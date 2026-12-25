# Prévia de jogada (`preview`)

Em alguns jogos (como a sinuca, onde é legal ver o taco do adversário se mexendo antes da tacada), a mesa pode enviar uma prévia da jogada em preparação.

## Quando usar (e quando não usar)

- **Use** quando ver o movimento do oponente melhora a experiência e não entrega nenhum segredo (ex.: ângulo e força do taco na sinuca).
- **Não use** em jogos de informação oculta se a prévia revelar qual carta secreta o jogador vai escolher antes de confirmar.

## Lado do servidor (`rules.preview`)

O método `preview` na interface `GameRules` é **opcional**:

```ts
preview?(state: State, seat: Seat, raw: unknown): unknown;
```

- Recebe o estado atual, a cadeira de quem enviou e o dado cru vindo do cliente.
- Deve validar estritamente `raw` (tipos, limites numéricos, rejeitar `NaN`/`Infinity`).
- Se a prévia for inválida ou não fizer sentido naquele momento, retorne `null` (o servidor descarta silenciosamente).
- O que retornar é repassado como `TablePreview` para todos os outros clientes da sala, **inclusive observadores**.

## Lado da mesa

- Envie `{ v: 1, type: "preview", seq, preview }` pela ponte usando o `seq` do último `update` recebido.
- **Limite de taxa:** envie no máximo **5 vezes por segundo** e **somente quando o valor mudar**.
- Ao receber `{ v: 1, type: "preview", seq, seat, preview }`, desenhe a prévia apenas se o `seq` bater com o atual.

## Garantias do servidor

- Só é aceita se `seat` estiver em `toAct` e o `seq` for o atual.
- Qualquer prévia atrasada ou inválida é descartada **sem gerar `error`** (atrasos de rede são normais em prévias).
- Não é guardada e não é reenviada para quem acabou de entrar.
- **Não conta como jogada:** não reinicia o relógio nem limpa o contador de ausências.

---

**Próximo passo:** conheça o padrão de visual, som, celular, licenças e testes em [5. Qualidade](../05-qualidade/README.md).
