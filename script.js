// Cardápio da Taverna do Javali Dourado (taverna fictícia)
const CARDAPIO = {
  entradas: [
    { emoji: "🍟", nome: "Escudos do Bárbaro", desc: "Batatas rústicas com casca, alecrim e alho assado na brasa.", preco: 32 },
    { emoji: "🧅", nome: "Anéis de Cebola do Feiticeiro", desc: "Empanados em massa de cerveja, com molho de mostarda e mel.", preco: 34, selo: "Favorito" },
    { emoji: "🍗", nome: "Asas do Grifo", desc: "Asinhas de frango laqueadas com molho defumado de pimenta.", preco: 42 },
    { emoji: "🧀", nome: "Tábua do Castelo", desc: "Queijos curados, linguiça artesanal, pão de centeio e geleia de frutas vermelhas.", preco: 68 },
  ],
  principais: [
    { emoji: "🐗", nome: "O Javali Dourado", desc: "Blend de 200 g na brasa, queijo prato derretido, bacon crocante e cebola caramelizada no pão brioche.", preco: 49, selo: "Da casa" },
    { emoji: "🐉", nome: "Fúria do Dragão", desc: "Blend de 180 g, cheddar, jalapeño, maionese de pimenta-fantasma e pão escuro.", preco: 52, selo: "Picante" },
    { emoji: "⚔️", nome: "Cavaleiro Real", desc: "Dois blends de 150 g, queijo coalho, ovo, bacon e molho da casa. Para quem voltou de batalha.", preco: 64 },
    { emoji: "🧙", nome: "Grimório do Mago", desc: "Blend de 180 g, gorgonzola, cogumelos salteados e mel de flores silvestres.", preco: 54 },
    { emoji: "🌲", nome: "Elfo da Floresta", desc: "Hambúrguer de grão-de-bico e cogumelos, rúcula, tomate assado e maionese verde.", preco: 46, selo: "Vegano" },
    { emoji: "👹", nome: "Banquete do Ogro", desc: "Três blends, três queijos, bacon, onion rings e molho barbecue. Ninguém termina sozinho.", preco: 89 },
  ],
  sobremesas: [
    { emoji: "🍎", nome: "Torta da Rainha", desc: "Torta de maçã com canela servida quente com sorvete de creme.", preco: 28 },
    { emoji: "🍯", nome: "Favo do Alquimista", desc: "Pão rústico tostado, mel, nozes e queijo cremoso.", preco: 26 },
    { emoji: "🍫", nome: "Pedra da Masmorra", desc: "Brownie denso de chocolate amargo com calda quente.", preco: 30, selo: "Favorito" },
    { emoji: "🍓", nome: "Cálice do Bardo", desc: "Frutas vermelhas, creme de mascarpone e farofa de biscoito.", preco: 29 },
  ],
  bebidas: [
    { emoji: "🍯", nome: "Hidromel da Casa", desc: "Bebida de mel fermentado, servida gelada em cálice de barro.", preco: 26, selo: "Encantada" },
    { emoji: "🍺", nome: "Caneca do Taverneiro", desc: "Cerveja artesanal do dia, 500 ml.", preco: 24 },
    { emoji: "🧪", nome: "Poção da Cura", desc: "Suco de frutas vermelhas, hortelã e água com gás. Sem álcool.", preco: 18 },
    { emoji: "🔮", nome: "Elixir do Mago", desc: "Chá gelado de hibisco que muda de cor com limão. Sem álcool.", preco: 18 },
  ],
};

const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const lista = document.getElementById("lista-cardapio");
const abas = document.querySelectorAll(".aba");

function mostrarCategoria(categoria) {
  lista.innerHTML = CARDAPIO[categoria]
    .map(
      (item, i) => `
      <article class="item" style="animation-delay:${i * 50}ms">
        <div class="item__emoji" aria-hidden="true">${item.emoji}</div>
        <div class="item__corpo">
          <div class="item__linha">
            <h3 class="item__nome">${item.nome}${item.selo ? `<span class="selo">${item.selo}</span>` : ""}</h3>
            <span class="item__preco">${formatarPreco(item.preco)}</span>
          </div>
          <p class="item__desc">${item.desc}</p>
        </div>
      </article>`
    )
    .join("");
}

abas.forEach((aba) => {
  aba.addEventListener("click", () => {
    abas.forEach((a) => {
      a.classList.remove("ativa");
      a.setAttribute("aria-selected", "false");
    });
    aba.classList.add("ativa");
    aba.setAttribute("aria-selected", "true");
    mostrarCategoria(aba.dataset.categoria);
  });
});

mostrarCategoria("entradas");

// Menu mobile
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuBtn.setAttribute("aria-expanded", String(aberto));
  menuBtn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Sombra no topo ao rolar
const topo = document.getElementById("topo");
window.addEventListener("scroll", () => {
  topo.classList.toggle("rolado", window.scrollY > 10);
}, { passive: true });

// Formulário de reserva (demonstração, sem envio real)
const form = document.getElementById("form-reserva");
const mensagem = document.getElementById("form-mensagem");
const campoData = document.getElementById("data");
const hoje = new Date();
hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
campoData.min = hoje.toISOString().split("T")[0];

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  let valido = true;
  form.querySelectorAll("input, select").forEach((campo) => {
    const ok = campo.checkValidity() && campo.value.trim() !== "";
    campo.closest(".campo").classList.toggle("erro", !ok);
    if (!ok) valido = false;
  });

  if (!valido) {
    mensagem.textContent = "O mensageiro precisa de todos os campos preenchidos corretamente.";
    mensagem.className = "form__mensagem falha";
    return;
  }

  const dados = new FormData(form);
  const [ano, mes, dia] = dados.get("data").split("-");
  const nome = dados.get("nome").trim().split(" ")[0];
  mensagem.textContent = `Saudações, ${nome}! Recebemos seu pedido para ${dados.get("pessoas")} aventureiro(s) no salão ${dados.get("salao")} em ${dia}/${mes}/${ano} às ${dados.get("horario")}. O taverneiro entrará em contato para confirmar.`;
  mensagem.className = "form__mensagem sucesso";
  form.reset();
  document.getElementById("pessoas").value = 2;
});

document.getElementById("ano").textContent = new Date().getFullYear();
