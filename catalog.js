const catalogProducts = [
  { page: 2, name: "Caixa Coração", description: "Caixa cartonada com laço e LED, chocolates e personalização com fotos, música e data do casal.", price: "R$ 135,00" },
  { page: 3, name: "Box Netflix 1 Episódio Favorito", description: "Box personalizado com tema Netflix, guloseimas e detalhes do filme ou série favorito do casal.", price: "R$ 135,00" },
  { page: 4, name: "Box Netflix 2 Episódio Favorito", description: "Caixa com LED, bebidas, chocolates e arte personalizada inspirada na história do casal.", price: "R$ 140,00" },
  { page: 5, name: "Box Iluminada", description: "Caixa MDF com LED e laço, quadro personalizado, polaroides e seleção de chocolates.", price: "R$ 185,00" },
  { page: 6, name: "Box Iluminada Spotify", description: "Caixa com LED, quadro Spotify, polaroides e chocolates.", price: "R$ 150,00" },
  { page: 7, name: "Box Nossa Sintonia", description: "Presente com polaroide de mesa, quadro personalizado, chaveiros e chocolates.", price: "R$ 160,00" },
  { page: 8, name: "Caixa Emoção", description: "Caixa personalizada com fotos, pelúcia e guloseimas para surpreender quem você ama.", price: "R$ 175,00" },
  { page: 9, name: "Box Chamego 1 Personalizada", description: "Box com polaroides, caneca personalizada, chaveiros, chocolate e guloseimas.", price: "R$ 135,00" },
  { page: 10, name: "Box Chamego 2 Personalizada", description: "Box com quadro Spotify, polaroides, chaveiros, Nutella e chocolates.", price: "R$ 145,00" },
  { page: 11, name: "Caixinha Spotify Personalizada", description: "Caixinha com polaroide de mesa musical, chaveiro, Nutella, wafer e cartão personalizado.", price: "R$ 55,00" },
  { page: 12, name: "Bandeja Você é Especial", description: "Bandeja de madeira com combinações de pelúcia, quadro personalizado, chocolates e chaveiro.", price: "A partir de R$ 120,00", options: ["Bandeja 1 — R$ 120,00", "Bandeja 2 — R$ 120,00", "Bandeja 3 — R$ 125,00"] },
  { page: 13, name: "Cesta Coração Vermelha", description: "Cesta em formato de coração com opções de pelúcia, quadro, polaroides e chocolates.", price: "A partir de R$ 125,00", options: ["Opção 1 — R$ 130,00", "Opção 2 — R$ 135,00", "Opção 3 — R$ 125,00"] },
  { page: 14, name: "Cesta Love You", description: "Cesta com opções de pelúcia, quadro personalizado e chocolates.", price: "A partir de R$ 98,00", options: ["Cesta 1 — R$ 98,00", "Cesta 2 — R$ 115,00", "Cesta 3 — R$ 105,00"] },
  { page: 15, name: "Rosa Eterna", description: "Rosa decorativa com LED e opção de incluir uma foto polaroide.", price: "R$ 75,00" },
  { page: 16, name: "Buquê Borboleta", description: "Buquê com borboletas, LED e opção de polaroides ou flores decorativas.", price: "A partir de R$ 75,00", options: ["25 borboletas — R$ 75,00", "50 borboletas — R$ 95,00"] },
  { page: 17, name: "Globo de Neve Personalizado", description: "Globo com foto, data e nome do casal.", price: "A partir de R$ 55,00", options: ["Com LED — R$ 65,00", "Sem LED — R$ 55,00"] },
  { page: 18, name: "Quadro 15x21 Polaroide + LED", description: "Quadro com quatro polaroides, prendedores, frase e QR code Spotify.", price: "R$ 50,00", options: ["10x15 - R$ 50,00", "15x21 - R$ 50,00", "21x30 - R$ 50,00"] },
  { page: 19, name: "Quadro Colagem", description: "Quadro com 25 fotos, foto principal, nome do casal e frase.", price: "A partir de R$ 25,00", options: ["10x15 - R$ 25,00", "15x21 - R$ 35,00", "21x30 - R$ 40,00"] },
  { page: 20, name: "Quadro Netflix", description: "Quadro personalizado com cinco fotos, título e data do casal.", price: "A partir de R$ 25,00", options: ["10x15 - R$ 25,00", "15x21 - R$ 35,00", "21x30 - R$ 40,00"] },
  { page: 21, name: "Quadro Spotify", description: "Quadro com foto, música e nome do casal.", price: "A partir de R$ 25,00", options: ["10x15 - R$ 25,00", "15x21 - R$ 35,00", "21x30 - R$ 40,00"] },
  { page: 22, name: "Quadro Calendário", description: "Quadro personalizado com foto, frase, música e data especial.", price: "A partir de R$ 25,00", options: ["10x15 - R$ 25,00", "15x21 - R$ 35,00", "21x30 - R$ 40,00"] },
  { page: 23, name: "Quadro Eu Te Amo em Várias Línguas", description: "Quadro com foto em preto e branco ou colorida e declaração personalizada.", price: "A partir de R$ 25,00", options: ["10x15 - R$ 25,00", "15x21 - R$ 35,00", "21x30 - R$ 40,00"] },
  { page: 24, name: "Quadro Frase Personalizado", description: "Quadro com nove fotos e uma frase ou texto escolhido por você.", price: "A partir de R$ 25,00", options: ["10x15 - R$ 25,00", "15x21 - R$ 35,00", "21x30 - R$ 40,00"] },
  { page: 25, name: "Quadro Nossa História", description: "Quadro com fotos em preto e branco, nome do casal e a história de vocês.", price: "A partir de R$ 25,00", options: ["10x15 - R$ 25,00", "15x21 - R$ 35,00", "21x30 - R$ 40,00"] },
  { page: 26, name: "Cofre Personalizado", description: "Cofre de vidro personalizado com foto e frase opcional.", price: "R$ 65,00" },
  { page: 27, name: "Chaveiro Personalizado", description: "Escolha personalização com frase, música, foto ou data. Acompanha cartão personalizado.", price: "R$ 8,00" },
  { page: 28, name: "Polaroides", description: "Fotos personalizadas com frase e data. Pedido mínimo de nove fotos.", price: "R$ 1,20 a unidade" },
  { page: 29, name: "12 Motivos para te Amar", description: "Álbum com 12 fotos personalizadas e 12 frases escolhidas por você.", price: "R$ 20,00" },
  { page: 30, name: "Polaroide de Mesa Personalizado", description: "Polaroide de mesa frente e verso, personalizada com frase, música ou data.", price: "R$ 15,00" },
  { page: 31, name: "Pote 50 Motivos para te Amar", description: "Pote de vidro com 50 frases, uma foto polaroide e cartão personalizado.", price: "R$ 40,00" },
  { page: 32, name: "Caixa Bombom Personalizada", description: "Caixa de bombons personalizada com fotos e frase do casal.", price: "R$ 29,90" },
  { page: 33, name: "Caneca de Porcelana Personalizada", description: "Caneca personalizada com foto, frase, música ou arte do casal.", price: "R$ 45,00" },
];

const productsGrid = document.querySelector("#products-grid");
const loadingMessage = document.querySelector("#catalog-loading");
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);
const isFrameProduct = (product) => product.page >= 18 && product.page <= 25;

if (productsGrid) {
  productsGrid.innerHTML = catalogProducts.map((product) => {
    const category = product.page <= 17
      ? { key: "kits", label: "Kits e presentes" }
      : product.page <= 25
        ? { key: "frames", label: "Quadros e decora\u00e7\u00e3o" }
        : { key: "personalized", label: "Lembran\u00e7as" };
    const options = product.options?.length
      ? `<label class="product-variant-label">${isFrameProduct(product) ? "Tamanho do quadro" : "Escolha a op\u00e7\u00e3o"}<select class="product-variant" aria-label="${isFrameProduct(product) ? "Tamanho do quadro" : "Escolha uma op\u00e7\u00e3o para " + escapeHtml(product.name)}">${product.options.map((option, index) => `<option value="${index}">${escapeHtml(option)}</option>`).join("")}</select></label>`
      : "";
    const frameControls = isFrameProduct(product)
      ? `<label class="product-variant-label">Cor da moldura<select class="product-frame-color" aria-label="Cor da moldura"><option value="Preta">Preta</option></select></label><label class="product-variant-label">Vidro<select class="product-frame-glass" aria-label="Acabamento do vidro"><option value="Com vidro">Com vidro</option><option value="Sem vidro">Sem vidro</option></select></label><label class="frame-option"><input class="frame-couple-toggle" type="checkbox" checked>Exibir nome do casal</label><input class="frame-couple-name" type="text" maxlength="33" placeholder="Nome do casal" aria-label="Nome do casal"><label class="frame-option"><input class="frame-song-toggle" type="checkbox">Exibir nome da música e artista</label><input class="frame-song-name" type="text" maxlength="55" placeholder="Nome da música e artista" aria-label="Nome da música e artista" disabled><span class="frame-photo-hint">Ao incluir a música, informe também o artista para a equipe incluir o QR Code. Até 55 caracteres.</span><label class="frame-photo-label">Sua foto para o quadro<input class="frame-photo-input" type="file" accept="image/*" multiple aria-label="Escolha uma ou mais fotos para o quadro" data-frame-photo="${product.page}"><span class="frame-photo-hint">Selecione até 10 imagens, com até 10 MB cada.</span></label><p class="frame-photo-status" aria-live="polite">Escolha as fotos que deseja enviar pelo WhatsApp.</p>`
      : "";

    return `
      <article class="product-card" data-category="${category.key}">
        <div class="product-media">
          <img class="product-image" src="assets/catalog/${product.page}.jpg" alt="${escapeHtml(product.name)} &mdash; foto do cat\u00e1logo HT Ess\u00eancia" loading="lazy" width="460" height="640">
          <p class="product-image-missing" hidden>Foto indispon\u00edvel</p>
          <span class="product-category">${escapeHtml(category.label)}</span>
        </div>
        <div class="product-content">
          <h3>${escapeHtml(product.name)}</h3>
          <p class="product-description">${escapeHtml(product.description)}</p>
          <p class="product-price">${escapeHtml(product.price)}</p>
          ${options}
          ${frameControls}
          <button class="product-add" type="button" data-product-page="${product.page}">${isFrameProduct(product) ? "Personalizar e adicionar" : "Adicionar \u00e0 sacola"} <span aria-hidden="true">+</span></button>
        </div>
      </article>`;
  }).join("");

  loadingMessage?.remove();

  productsGrid.querySelectorAll(".product-image").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      const fallback = image.parentElement.querySelector(".product-image-missing");
      if (fallback) fallback.hidden = false;
    }, { once: true });
  });

  const searchInput = document.querySelector("#product-search");
  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const resultCount = document.querySelector("#products-count");
  const emptyMessage = document.querySelector("#catalog-empty");
  let selectedCategory = "all";

  function updateCatalog() {
    const query = searchInput?.value.trim().toLocaleLowerCase("pt-BR") || "";
    let visibleCount = 0;

    productsGrid.querySelectorAll(".product-card").forEach((card) => {
      const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
      const matchesSearch = card.textContent.toLocaleLowerCase("pt-BR").includes(query);
      const isVisible = matchesCategory && matchesSearch;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (resultCount) resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "produto" : "produtos"}`;
    if (emptyMessage) emptyMessage.hidden = visibleCount !== 0;
  }

  searchInput?.addEventListener("input", updateCatalog);
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category || "all";
      filterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      updateCatalog();
    });
  });

  document.querySelectorAll("[data-category-target], [data-catalog-search]").forEach((tile) => {
    tile.addEventListener("click", () => {
      const category = tile.dataset.categoryTarget;
      const query = tile.dataset.catalogSearch;
      const targetFilter = filterButtons.find((button) => button.dataset.category === (category || "all"));
      targetFilter?.click();
      if (searchInput && category) {
        searchInput.value = "";
        searchInput.dispatchEvent(new Event("input", { bubbles: true }));
      }
      if (searchInput && query) {
        searchInput.value = query;
        searchInput.dispatchEvent(new Event("input", { bubbles: true }));
      }
    });
  });

  updateCatalog();
}

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const cartStorageKey = "ht-essencia-cart-v2";
const maxLineQuantity = 99;
const maxFramePhotos = 10;
const maxFramePhotoBytes = 10 * 1024 * 1024;
const whatsappLink = "https://wa.me/message/DYG3FTOPPRBBD1";
const cartDialog = document.querySelector("#cart-dialog");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartCount = document.querySelector("#cart-count");
const cartSubtotal = document.querySelector("#cart-subtotal");
const checkoutLink = document.querySelector("#cart-checkout");
const cartPhotoStatus = document.querySelector("#cart-photo-status");
const customerName = document.querySelector("#cart-customer-name");
const postalCode = document.querySelector("#cart-cep");
const cepStatus = document.querySelector("#cep-status");
const street = document.querySelector("#cart-street");
const streetNumber = document.querySelector("#cart-number");
const addressComplement = document.querySelector("#cart-complement");
const neighborhood = document.querySelector("#cart-neighborhood");
const city = document.querySelector("#cart-city");
const state = document.querySelector("#cart-state");
const deliveryDetails = document.querySelector("#cart-delivery-details");
const getLineProduct = (line) => catalogProducts.find((product) => product.page === line.page);
const requiredCheckoutFields = [customerName, postalCode, street, streetNumber, neighborhood, city, state].filter(Boolean);
let lastRequestedCep = "";
let cepLookupController = null;
const frameCustomizationsByLine = new Map();

function readPrice(text) {
  const match = String(text).match(/(\d+(?:\.\d{3})*,\d{2}|\d+(?:\.\d{3})*\.\d{2})/);
  return match ? Number(match[1].replace(/\./g, "").replace(",", ".")) : 0;
}

function getProductOption(product, index) {
  const text = product.options?.[index] || product.price;
  return { label: product.options?.length ? text.split(/\s+[—–-]\s+/)[0] : "", price: readPrice(text) };
}

function cartLineKey(line) {
  return `${line.page}:${line.variantIndex}`;
}

function checkoutReady() {
  const framePhotosReady = cart.every((line) => {
    const product = getLineProduct(line);
    return !isFrameProduct(product) || (frameCustomizationsByLine.get(cartLineKey(line))?.photos.length || 0) > 0;
  });
  return cart.length > 0 && framePhotosReady && requiredCheckoutFields.every((field) => field.value.trim() && field.checkValidity());
}

let cart = [];
try {
  const saved = JSON.parse(localStorage.getItem(cartStorageKey) || "[]");
  if (Array.isArray(saved)) cart = saved.filter((line) => {
    if (!line || typeof line !== "object") return false;
    const product = getLineProduct(line);
    return product && Number.isInteger(line.variantIndex) && line.variantIndex >= 0 && line.variantIndex < (product.options?.length || 1) && Number.isSafeInteger(line.qty) && line.qty > 0 && line.qty <= maxLineQuantity;
  });
} catch { cart = []; }

function orderMessage() {
  const lines = cart.map((line) => {
    const product = getLineProduct(line);
    const option = getProductOption(product, line.variantIndex);
    const customization = frameCustomizationsByLine.get(cartLineKey(line));
    const frameDetails = isFrameProduct(product)
      ? `; moldura preta; ${customization?.glass || "com vidro"}${customization?.coupleName ? `; casal: ${customization.coupleName}` : ""}${customization?.song ? `; música/artista: ${customization.song}` : ""}; fotos: ${(customization?.photos || []).map((file) => file.name).join(", ")}`
      : "";
    return `- ${line.qty}x ${product.name}${option.label ? ` (${option.label})` : ""}${frameDetails} - ${money.format(option.price)} cada - ${money.format(option.price * line.qty)}`;
  });
  const subtotal = cart.reduce((sum, line) => sum + getProductOption(getLineProduct(line), line.variantIndex).price * line.qty, 0);
  const address = [
    `Nome: ${customerName?.value.trim() || ""}`,
    `CEP: ${postalCode?.value.trim() || ""}`,
    `Endereço: ${street?.value.trim() || ""}, ${streetNumber?.value.trim() || ""}`,
    addressComplement?.value.trim() ? `Complemento: ${addressComplement.value.trim()}` : "",
    `Bairro: ${neighborhood?.value.trim() || ""}`,
    `Cidade/UF: ${city?.value.trim() || ""}/${state?.value.trim() || ""}`
  ];
  const message = ["Ol\u00e1, HT Ess\u00eancia! Quero fazer este pedido:", "", ...lines, "", `Subtotal: ${money.format(subtotal)}`, "", "ENDEREÇO DE ENTREGA", ...address, deliveryDetails?.value.trim() ? `Observações: ${deliveryDetails.value.trim()}` : "", "", "Por favor, confirme o frete, a disponibilidade e a forma de pagamento para finalizar."].filter(Boolean).join("\n");
  return message;
}

function renderCart() {
  if (!cartItems) return;
  cart = cart.filter((line) => getLineProduct(line));
  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = cart.reduce((sum, line) => sum + getProductOption(getLineProduct(line), line.variantIndex).price * line.qty, 0);
  if (cartCount) cartCount.textContent = String(count);
  if (cartEmpty) cartEmpty.hidden = cart.length > 0;
  cartItems.innerHTML = cart.map((line) => {
    const product = getLineProduct(line);
    const option = getProductOption(product, line.variantIndex);
    const safeName = escapeHtml(product.name);
    const safeLabel = escapeHtml(option.label);
    const customization = frameCustomizationsByLine.get(cartLineKey(line));
    const photos = customization?.photos || [];
    const frameSummary = isFrameProduct(product)
      ? `<p class="cart-line-photos">Moldura preta · ${escapeHtml(customization?.glass || "Com vidro")}${customization?.coupleName ? ` · ${escapeHtml(customization.coupleName)}` : ""}${customization?.song ? ` · ${escapeHtml(customization.song)}` : ""} · ${photos.length ? `${photos.length} foto(s) selecionada(s)` : "selecione as fotos no catálogo"}</p>`
      : "";
    return `<article class="cart-line" data-key="${cartLineKey(line)}"><img src="assets/catalog/${line.page}.jpg" alt="" width="54" height="75"><div class="cart-line-info"><h3>${safeName}</h3><p>${safeLabel ? `${safeLabel} | ` : ""}${money.format(option.price)} cada</p>${frameSummary}<div class="cart-line-actions"><div class="quantity-control" aria-label="Quantidade"><button type="button" data-action="decrease" aria-label="Diminuir quantidade de ${safeName}">-</button><span>${line.qty}</span><button type="button" data-action="increase" aria-label="Aumentar quantidade de ${safeName}">+</button></div><button class="cart-remove" type="button" data-action="remove">Remover</button></div></div><strong class="cart-line-price">${money.format(option.price * line.qty)}</strong></article>`;
  }).join("");
  if (cartSubtotal) cartSubtotal.textContent = money.format(subtotal);
  if (cartPhotoStatus) {
    const missingFramePhotos = cart.filter((line) => isFrameProduct(getLineProduct(line)) && !(frameCustomizationsByLine.get(cartLineKey(line))?.photos.length));
    cartPhotoStatus.hidden = !cart.some((line) => isFrameProduct(getLineProduct(line)));
    cartPhotoStatus.textContent = missingFramePhotos.length
      ? "Para continuar, selecione as fotos de cada quadro no catálogo. Depois de abrir o WhatsApp, anexe as imagens à conversa."
      : "Depois de abrir a conversa do WhatsApp, anexe as fotos escolhidas. O link preenche o pedido, mas não consegue anexar arquivos automaticamente.";
  }
  if (checkoutLink) {
    checkoutLink.href = `${whatsappLink}?text=${encodeURIComponent(orderMessage())}`;
    checkoutLink.setAttribute("aria-disabled", String(!checkoutReady()));
    checkoutLink.tabIndex = checkoutReady() ? 0 : -1;
  }
  try { localStorage.setItem(cartStorageKey, JSON.stringify(cart)); } catch { /* Cart remains usable for this visit. */ }
}

productsGrid?.addEventListener("click", (event) => {
  const button = event.target.closest(".product-add");
  if (!button) return;
  const page = Number(button.dataset.productPage);
  const product = catalogProducts.find((item) => item.page === page);
  if (!product) return;
  const variantIndex = Number(button.closest(".product-content")?.querySelector(".product-variant")?.value || 0);
  const line = cart.find((item) => item.page === page && item.variantIndex === variantIndex);
  if (isFrameProduct(product)) {
    const content = button.closest(".product-content");
    const photoInput = content?.querySelector(".frame-photo-input");
    const status = content?.querySelector(".frame-photo-status");
    const coupleName = content?.querySelector(".frame-couple-toggle")?.checked
      ? content.querySelector(".frame-couple-name")?.value.trim() || ""
      : "";
    const song = content?.querySelector(".frame-song-toggle")?.checked
      ? content.querySelector(".frame-song-name")?.value.trim() || ""
      : "";
    const glass = content?.querySelector(".product-frame-glass")?.value || "Com vidro";
    const photos = [...(photoInput?.files || [])];
    if (content?.querySelector(".frame-song-toggle")?.checked && !song) {
      if (status) status.textContent = "Informe o nome da música e do artista ou desmarque essa opção.";
      content.querySelector(".frame-song-name")?.focus();
      return;
    }
    if (!photos.length) {
      if (status) status.textContent = "Escolha pelo menos uma foto para personalizar este quadro.";
      photoInput?.focus();
      return;
    }
    if (photos.length > maxFramePhotos || photos.some((file) => !file.type.startsWith("image/") || file.size > maxFramePhotoBytes)) {
      if (status) status.textContent = "Escolha até 10 imagens, cada uma com no máximo 10 MB.";
      photoInput?.focus();
      return;
    }
    frameCustomizationsByLine.set(cartLineKey({ page, variantIndex }), { photos, coupleName, song, glass });
    if (status) status.textContent = `${photos.length} foto(s) selecionada(s). Ao abrir o WhatsApp, anexe essas imagens à conversa.`;
  }
  if (line) {
    if (line.qty < maxLineQuantity) line.qty += 1;
  } else {
    cart.push({ page, variantIndex, qty: 1 });
  }
  renderCart();
  button.classList.add("added");
  button.innerHTML = 'Adicionado <span aria-hidden="true">+</span>';
  window.setTimeout(() => {
    button.classList.remove("added");
    button.innerHTML = `${isFrameProduct(product) ? "Personalizar e adicionar" : "Adicionar \u00e0 sacola"} <span aria-hidden="true">+</span>`;
  }, 1100);
});

productsGrid?.addEventListener("change", (event) => {
  const toggle = event.target.closest(".frame-couple-toggle, .frame-song-toggle");
  if (toggle) {
    const content = toggle.closest(".product-content");
    const field = toggle.classList.contains("frame-couple-toggle")
      ? content?.querySelector(".frame-couple-name")
      : content?.querySelector(".frame-song-name");
    if (field) field.disabled = !toggle.checked;
    return;
  }
  const photoInput = event.target.closest(".frame-photo-input");
  if (!photoInput) return;
  const status = photoInput.closest(".product-content")?.querySelector(".frame-photo-status");
  const photos = [...(photoInput.files || [])];
  if (!status) return;
  if (!photos.length) status.textContent = "Escolha as fotos que deseja enviar pelo WhatsApp.";
  else if (photos.length > maxFramePhotos || photos.some((file) => !file.type.startsWith("image/") || file.size > maxFramePhotoBytes)) status.textContent = "Escolha até 10 imagens, cada uma com no máximo 10 MB.";
  else status.textContent = `${photos.length} foto(s) pronta(s) para adicionar ao pedido.`;
});

cartItems?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  const row = button?.closest(".cart-line");
  if (!button || !row) return;
  const [page, variantIndex] = row.dataset.key.split(":").map(Number);
  const line = cart.find((item) => item.page === page && item.variantIndex === variantIndex);
  if (!line) return;
  if (button.dataset.action === "increase" && line.qty < maxLineQuantity) line.qty += 1;
  if (button.dataset.action === "decrease") line.qty -= 1;
  if (button.dataset.action === "remove" || line.qty < 1) {
    frameCustomizationsByLine.delete(cartLineKey(line));
    cart = cart.filter((item) => item !== line);
  }
  renderCart();
});

document.querySelector("#cart-open")?.addEventListener("click", () => cartDialog?.showModal());
document.querySelector("#cart-close")?.addEventListener("click", () => cartDialog?.close());
cartDialog?.addEventListener("click", (event) => { if (event.target === cartDialog) cartDialog.close(); });
deliveryDetails?.addEventListener("input", renderCart);
requiredCheckoutFields.forEach((field) => field.addEventListener("input", renderCart));

async function lookupAddressByCep() {
  const digits = postalCode?.value.replace(/\D/g, "") || "";
  if (digits.length !== 8) {
    if (cepStatus) cepStatus.textContent = "Confira o CEP: ele precisa ter oito números.";
    postalCode?.focus();
    return;
  }
  if (digits === lastRequestedCep) return;
  cepLookupController?.abort();
  const controller = new AbortController();
  cepLookupController = controller;
  lastRequestedCep = digits;
  if (cepStatus) cepStatus.textContent = "Buscando endereço…";
  postalCode?.setAttribute("aria-busy", "true");
  try {
    const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`, {
      signal: controller.signal,
      credentials: "omit",
      referrerPolicy: "no-referrer",
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error("CEP lookup failed");
    const data = await response.json();
    if (data.erro) {
      lastRequestedCep = "";
      if (cepStatus) cepStatus.textContent = "Não encontramos esse CEP. Confira ou preencha o endereço manualmente.";
      return;
    }
    if (street) street.value = data.logradouro || "";
    if (neighborhood) neighborhood.value = data.bairro || "";
    if (city) city.value = data.localidade || "";
    if (state) state.value = data.uf || "";
    if (addressComplement && !addressComplement.value) addressComplement.value = data.complemento || "";
    if (cepStatus) cepStatus.textContent = "Endereço encontrado. Confira os dados e informe o número.";
    streetNumber?.focus();
    renderCart();
  } catch {
    if (controller.signal.aborted) return;
    lastRequestedCep = "";
    if (cepStatus) cepStatus.textContent = "Não foi possível buscar agora. Você pode preencher o endereço manualmente.";
  } finally {
    if (cepLookupController === controller) postalCode?.removeAttribute("aria-busy");
  }
}

postalCode?.addEventListener("input", () => {
  const digits = postalCode.value.replace(/\D/g, "").slice(0, 8);
  postalCode.value = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
  renderCart();
  if (digits.length === 8 && digits !== lastRequestedCep) lookupAddressByCep();
});
document.querySelector("#cep-lookup")?.addEventListener("click", lookupAddressByCep);
state?.addEventListener("input", () => { state.value = state.value.toLocaleUpperCase("pt-BR").slice(0, 2); renderCart(); });
checkoutLink?.addEventListener("click", (event) => {
  if (checkoutReady()) {
    navigator.clipboard?.writeText(orderMessage()).catch(() => {});
    return;
  }
  event.preventDefault();
  const invalid = requiredCheckoutFields.find((field) => !field.value.trim() || !field.checkValidity());
  invalid?.focus();
  invalid?.reportValidity();
});
renderCart();

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealTargets = document.querySelectorAll(".hero-copy, .hero-visual, .brand-strip-inner, .featured-heading, .category-tile, .category-promo, .section-heading, .catalog-controls, .product-card, .catalog-note, .process-heading, .steps li, .personalize-visual, .personalize-copy, .contact-inner > *, .community-inner > *, .footer-main, .footer-bottom");
  document.body.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    revealObserver.observe(target);
  });
}
