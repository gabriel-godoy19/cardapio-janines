/* ============================================================
   ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR NO DIA A DIA.
   Preços com ponto: 28.90  |  Textos sempre entre "aspas".
   ============================================================ */
window.CARDAPIO = {
  loja: {
    nome: "Janine’s Kit Festa",
    descricao: "Faça seu pedido aqui. É fácil!",
    logo: "fotos/logo.png",
    desenho: "festa", // desenho do topo
    // Só números, com 55 + DDD. Ex.: "5511912345678".
    // Vazio = o WhatsApp pergunta para quem enviar (bom para testar).
    whatsapp: "5542999184328",
    endereco: "Avenida General Carlos Cavalcanti, 1800, Ponta Grossa, Paraná",
    // Apague o texto (deixe "") quando o cardápio for o verdadeiro.
    aviso: "Preços válidos para pedidos a partir de 01/01/2027.",
    telefone: "(42) 3028-8103",
    // Antes desta data (ano-mês-dia) aparece "Abrimos em..." e ninguém faz pedido.
    // Para testar antes, abra o link com #teste no fim. Depois da abertura, pode deixar "".
    abreEm: "",
    fusoHorario: "America/Sao_Paulo"
  },

  // Retirada todos os dias, das 8h às 17h, com 24h de antecedência.
  // Pedido feito até o meio-dia pode sair com menos de 24h (inclusive no mesmo dia,
  // a partir das 15h), mas só depois que a loja confirmar.
  agendarRetirada: {
    ativo: true, das: "08:00", ate: "17:00", intervaloMin: 30,
    antecedenciaHoras: 24, urgentePedidoAte: "12:00", mesmoDiaAPartirDe: "15:00"
  },
  // Sinal: pedido acima do valor, ou item com "pessoas" igual ou maior.
  // percentual: 50 mostra o valor do sinal; null = "a combinar".
  sinal: { acimaDe: 500.00, pessoas: 40, percentual: 50 },
  pagamento: ["Pix", "Cartão de crédito", "Cartão de débito", "Dinheiro"],

  // Grupos de opções reutilizáveis. min 1 = obrigatório.
  opcoes: {
    salgados: { nome: "Salgados", pergunta: "Quais salgados você quer?", min: 1, max: 7, dica: "Toque em quantos quiser", itens: [
      { nome: "Coxinha", preco: 0, desenho: "coxinha" },
      { nome: "Trouxinha de frango", preco: 0, desenho: "trouxinha" },
      { nome: "Pastel de carne", preco: 0, desenho: "pastelCarne" },
      { nome: "Pastel de pizza", preco: 0, desenho: "pastelPizza" },
      { nome: "Risólis de pizza", preco: 0, desenho: "risolis" },
      { nome: "Quibe", preco: 0, desenho: "quibe" },
      { nome: "Enrolado de vina", preco: 0, desenho: "enroladoVina" } ] },
    doces: { nome: "Doces", pergunta: "Quais doces você quer?", min: 1, max: 5, dica: "Toque em quantos quiser", itens: [
      { nome: "Beijinho", preco: 0, desenho: "beijinho" },
      { nome: "Bicho de pé", preco: 0, desenho: "bichoPe" },
      { nome: "Brigadeiro", preco: 0, desenho: "brigadeiro" },
      { nome: "Cajuzinho", preco: 0, desenho: "cajuzinho" },
      { nome: "Dois amores", preco: 0, desenho: "doisAmores" } ] },
    bolo: { nome: "Sabor do bolo", pergunta: "Qual o sabor do bolo?", min: 1, max: 1, itens: [
      { nome: "Prestígio", preco: 0, desenho: "bPrestigio" },
      { nome: "Sonho de valsa", preco: 0, desenho: "bSonho" },
      { nome: "Brigadeirão", preco: 0, desenho: "bBrigadeirao" },
      { nome: "Dois amores", preco: 0, desenho: "bDoisAmores" } ] }
  },

  /* Cada item: nome e preco. Opcionais: descricao, opcoes, esgotado: true,
     foto: "fotos/arquivo.jpg" (aparece no lugar do desenho), pessoas (regra do sinal),
     leva (o que vem no kit).
     Categoria com unidade: "cento" ou "kg" tem preço por cento ou por quilo;
     No cento, o cliente digita quantas unidades quer e paga proporcional.
     minimo = menor pedido; passo = quanto o botão + soma; inicial = quantidade sugerida. */
  categorias: [
    { nome: "Kits festa", tipo: "kit", itens: [
      { nome: "Kit 10 pessoas", pessoas: 10, preco: 190.00, leva: { bolo: "1,5 kg", salgados: "120", doces: "50" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" },
      { nome: "Kit 15 pessoas", pessoas: 15, preco: 285.00, leva: { bolo: "2 kg", salgados: "180", doces: "75" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" },
      { nome: "Kit 20 pessoas", pessoas: 20, preco: 380.00, leva: { bolo: "2,5 kg", salgados: "240", doces: "100" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" },
      { nome: "Kit 25 pessoas", pessoas: 25, preco: 475.00, leva: { bolo: "3 kg", salgados: "300", doces: "125" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" },
      { nome: "Kit 30 pessoas", pessoas: 30, preco: 570.00, leva: { bolo: "3,5 kg", salgados: "360", doces: "150" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" },
      { nome: "Kit 35 pessoas", pessoas: 35, preco: 665.00, leva: { bolo: "4 kg", salgados: "420", doces: "175" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" },
      { nome: "Kit 40 pessoas", pessoas: 40, preco: 760.00, leva: { bolo: "4,5 kg", salgados: "480", doces: "200" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" },
      { nome: "Kit 50 pessoas", pessoas: 50, preco: 950.00, leva: { bolo: "5,5 kg", salgados: "600", doces: "250", churros: "150" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" },
      { nome: "Kit 60 pessoas", pessoas: 60, preco: 1140.00, leva: { bolo: "6,5 kg", salgados: "720", doces: "300", churros: "180" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" },
      { nome: "Kit 70 pessoas", pessoas: 70, preco: 1330.00, leva: { bolo: "7,5 kg", salgados: "840", doces: "350", churros: "210" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" },
      { nome: "Kit 80 pessoas", pessoas: 80, preco: 1520.00, leva: { bolo: "8,5 kg", salgados: "960", doces: "400", churros: "240" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" },
      { nome: "Kit 100 pessoas", pessoas: 100, preco: 1900.00, leva: { bolo: "10,5 kg", salgados: "1.200", doces: "500", churros: "300" }, opcoes: ["salgados", "doces", "bolo"], desenho: "festa" } ] },
    { nome: "Salgados fritos", unidade: "cento", minimo: 1, passo: 10, inicial: 100, tipo: "salgado", itens: [
      { nome: "Coxinha de frango", preco: 90.00, desenho: "coxinha" },
      { nome: "Bolinha de queijo", preco: 90.00, desenho: "bolinha" },
      { nome: "Risólis de pizza", preco: 90.00, desenho: "risolis" },
      { nome: "Pastel de carne", preco: 90.00, desenho: "pastelCarne" },
      { nome: "Pastel de pizza", preco: 90.00, desenho: "pastelPizza" },
      { nome: "Quibe", preco: 100.00, desenho: "quibe" } ] },
    { nome: "Salgados assados", unidade: "cento", minimo: 1, passo: 10, inicial: 100, tipo: "salgado", itens: [
      { nome: "Trouxinha de frango", preco: 90.00, desenho: "trouxinha" },
      { nome: "Enrolado de vina", preco: 90.00, desenho: "enroladoVina" },
      { nome: "Enrolado de pizza", preco: 90.00, desenho: "enroladoPizza" },
      { nome: "Barquete de salpicão", preco: 100.00, desenho: "barquete" },
      { nome: "Esfirra de carne", preco: 100.00, desenho: "esfirra" },
      { nome: "Mini pizza", preco: 120.00, desenho: "miniPizza" },
      { nome: "Folhado de queijo e presunto", preco: 120.00, desenho: "folhadoQueijo" },
      { nome: "Folhado de palmito", preco: 120.00, desenho: "folhadoPalmito" },
      { nome: "Quiche", preco: 120.00, desenho: "quiche" },
      { nome: "Mini x-salada", preco: 200.00, desenho: "xsalada" } ] },
    { nome: "Doces tradicionais", unidade: "cento", minimo: 1, passo: 10, inicial: 100, tipo: "doce", itens: [
      { nome: "Brigadeiro", preco: 120.00, desenho: "brigadeiro" },
      { nome: "Beijinho", preco: 120.00, desenho: "beijinho" },
      { nome: "Bicho de pé", preco: 120.00, desenho: "bichoPe" },
      { nome: "Cajuzinho", preco: 120.00, desenho: "cajuzinho" },
      { nome: "Dois amores", preco: 120.00, desenho: "doisAmores" },
      { nome: "Olho de sogra", preco: 120.00, desenho: "olhoSogra" },
      { nome: "Doce de uva", preco: 140.00, desenho: "doceUva" } ] },
    { nome: "Doces finos", unidade: "cento", minimo: 1, passo: 10, inicial: 100, tipo: "doce", itens: [
      { nome: "Camafeu", preco: 220.00, desenho: "camafeu" },
      { nome: "Bombom de ameixa", preco: 220.00, desenho: "bombomAmeixa" },
      { nome: "Bombom de cereja", preco: 220.00, desenho: "bombomCereja" },
      { nome: "Bombom de uva", preco: 220.00, desenho: "bombomUva" },
      { nome: "Bombom de damasco", preco: 220.00, desenho: "bombomDamasco" } ] },
    { nome: "Doces gourmet", unidade: "cento", minimo: 1, passo: 10, inicial: 100, tipo: "doce", itens: [
      { nome: "Bombom de morango", preco: 280.00, desenho: "bombomMorango" },
      { nome: "Trufa", preco: 280.00, desenho: "trufa" },
      { nome: "Copo de chocolate", preco: 280.00, desenho: "copo" },
      { nome: "Mini pudim", preco: 280.00, desenho: "pudim" },
      { nome: "Mini tortinhas", preco: 280.00, desenho: "tortinha" } ] },
    { nome: "Bolos tradicionais", unidade: "kg", minimo: 1, passo: 0.5, tipo: "bolo", itens: [
      { nome: "Prestígio", preco: 65.00, desenho: "bPrestigio" },
      { nome: "Dois amores", preco: 65.00, desenho: "bDoisAmores" },
      { nome: "Sonho de valsa", preco: 65.00, desenho: "bSonho" },
      { nome: "Brigadeiro", preco: 65.00, desenho: "bBrigadeiro" },
      { nome: "Cocada", preco: 65.00, desenho: "bCocada" } ] },
    { nome: "Bolos frutados", unidade: "kg", minimo: 1, passo: 0.5, tipo: "bolo", itens: [
      { nome: "Nata e frutas", preco: 75.00, desenho: "bFrutas" },
      { nome: "Abacaxi com coco", preco: 75.00, desenho: "bAbacaxi" } ] },
    { nome: "Bolos gourmet", unidade: "kg", minimo: 1, passo: 0.5, tipo: "bolo", itens: [
      { nome: "Ouro branco", preco: 85.00, desenho: "bOuro" },
      { nome: "Quatro leites com morango", preco: 90.00, desenho: "bQuatroLeites" },
      { nome: "Floresta negra", preco: 85.00, desenho: "bFloresta" },
      { nome: "Marta Rocha", preco: 90.00, desenho: "bMarta" },
      { nome: "Morango", preco: 85.00, desenho: "bMorango" } ] }
  ]
};
