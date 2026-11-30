// Cardápio da Casa Alecrim (restaurante fictício)
const CARDAPIO = {
  entradas: [
    { emoji: "🥖", nome: "Pão de fermentação natural", desc: "Saído do forno a lenha, com manteiga de ervas e flor de sal.", preco: 24 },
    { emoji: "🧀", nome: "Pastéis de queijo canastra", desc: "Massa crocante, queijo da serra e geleia de pimenta.", preco: 38, selo: "Favorito" },
    { emoji: "🥗", nome: "Salada da horta", desc: "Folhas orgânicas, abóbora assada, castanha-do-pará e vinagrete de laranja.", preco: 36 },
    { emoji: "🍤", nome: "Bolinho de camarão", desc: "Camarão, mandioca e coentro, com maionese de limão-cravo.", preco: 46 },
  ],
  principais: [
    { emoji: "🦆", nome: "Arroz de pato", desc: "Pato confitado, linguiça artesanal, azeitonas e laranja.", preco: 89, selo: "Da casa" },
    { emoji: "🐟", nome: "Peixe do dia na folha de bananeira", desc: "Com purê de banana-da-terra, farofa de castanha e vinagrete.", preco: 94 },
    { emoji: "🥩", nome: "Costela no forno a lenha", desc: "Assada por 12 horas, com mandioca cremosa e couve crocante.", preco: 98 },
    { emoji: "🍄", nome: "Risoto de cogumelos", desc: "Cogumelos frescos, queijo da Serra da Mantiqueira e alecrim.", preco: 78, selo: "Vegetariano" },
    { emoji: "🍗", nome: "Galinha caipira com quiabo", desc: "Receita de família, servida com angu e pimenta biquinho.", preco: 82 },
    { emoji: "🌱", nome: "Moqueca de palmito e banana", desc: "Leite de coco, dendê e arroz de coco. Totalmente vegetal.", preco: 74, selo: "Vegano" },
  ],
  sobremesas: [
    { emoji: "🍮", nome: "Pudim de leite", desc: "Clássico, cremoso e com calda de caramelo no ponto.", preco: 26 },
    { emoji: "🧀", nome: "Romeu e Julieta", desc: "Queijo minas assado com goiabada cascão quente.", preco: 32, selo: "Favorito" },
    { emoji: "🍫", nome: "Bolo de chocolate do forno", desc: "Servido quente, com sorvete de doce de leite.", preco: 34 },
    { emoji: "🥭", nome: "Sorbet de manga com maracujá", desc: "Leve, refrescante e sem lactose.", preco: 24 },
  ],
  bebidas: [
    { emoji: "🍋", nome: "Limonada de alecrim", desc: "Limão-siciliano, alecrim fresco e água com gás.", preco: 16 },
    { emoji: "🍹", nome: "Caipirinha de caju", desc: "Cachaça artesanal, caju e limão.", preco: 28 },
    { emoji: "🍷", nome: "Taça de vinho da casa", desc: "Tinto ou branco, selecionados pelo nosso sommelier.", preco: 32 },
    { emoji: "☕", nome: "Café coado", desc: "Grãos especiais do sul de Minas.", preco: 9 },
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
    mensagem.textContent = "Por favor, preencha todos os campos corretamente.";
    mensagem.className = "form__mensagem falha";
    return;
  }

  const dados = new FormData(form);
  const [ano, mes, dia] = dados.get("data").split("-");
  const nome = dados.get("nome").trim().split(" ")[0];
  mensagem.textContent = `Obrigado, ${nome}! Recebemos seu pedido para ${dados.get("pessoas")} pessoa(s) em ${dia}/${mes}/${ano} às ${dados.get("horario")}. Entraremos em contato para confirmar.`;
  mensagem.className = "form__mensagem sucesso";
  form.reset();
  document.getElementById("pessoas").value = 2;
});

document.getElementById("ano").textContent = new Date().getFullYear();
