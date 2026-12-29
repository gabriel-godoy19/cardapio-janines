# Cardápio digital

Site simples, sem mensalidade de sistema e sem banco de dados. Abra `index.html` no navegador para ver.

- `cardapio.js`: nome, WhatsApp, horários, bairros, itens e preços. **É o único que você edita.**
- `fotos/`: coloque as fotos aqui e escreva `foto: "fotos/nome.jpg"` no item (deitadas ou quadradas, até uns 200 KB). A foto entra no lugar do desenho.
- `index.html`, `estilo.css`, `app.js`, `desenhos.js`: o site em si.

## Tarefas comuns
- **Acabou um item:** acrescente `esgotado: true` nele. Para voltar, apague.
- **Preços do kit:** hoje são R$ 19,00 por pessoa; ao mudar, altere o `preco` de cada kit.
- **Mudar preço:** altere `preco` (com ponto, `28.90`).


Depois de editar, envie os arquivos de novo para a hospedagem.

## Mensagem automática (WhatsApp Business: Ferramentas comerciais > Mensagem de saudação)
> Olá! Para agilizar, faça seu pedido pelo cardápio: LINK
> Escolha os itens e toque em enviar. O pedido chega pronto aqui e a gente confirma. Se preferir, é só escrever sua dúvida.

## Cuidado ao atender
O cliente pode editar o texto antes de enviar. Confira os valores antes de confirmar e o comprovante do Pix antes de preparar.

## Próxima etapa: agente de IA 24h
O que já está pronto para ele:
- `cardapio.js` é a fonte única de itens, preços e horários.
- Todo pedido chega no mesmo formato, com um código.

O que faltará: conta na API oficial do WhatsApp (Meta), um servidor sempre ligado que receba as mensagens, e o agente. Prazos de retirada e sinal também estão no `cardapio.js`. Regras recomendadas: recalcular o total pelo cardápio, nunca inventar item ou desconto, e passar para uma pessoa em reclamação, alergia ou problema de pagamento.

## Imagens para o WhatsApp
`artes/kit-festa.png` e `artes/salgados-doces-bolos.png` usam os preços do `cardapio.js`. Mudou um preço, gere de novo com `node artes/gerar.js` (precisa do Playwright).

## Data de abertura
`abreEm` no `cardapio.js`. Antes da data, só o link com `#teste` no fim mostra o cardápio.
