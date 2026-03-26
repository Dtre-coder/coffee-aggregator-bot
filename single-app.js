const FAVORITES_KEY_SINGLE = "coffee_favorites_v2_single";

const PRODUCTS = {
  latte_simple: { id: "latte_simple", title: "Латте", type: "latte", cafe: "Simple Coffee", desc: "Мягкий эспрессо с молоком и нежной пеной.", img: "assets/latte.svg", price: 210 },
  cappuccino_simple: { id: "cappuccino_simple", title: "Капучино", type: "cappuccino", cafe: "Simple Coffee", desc: "Классический капучино с плотной текстурой пены.", img: "assets/cappuccino.svg", price: 200 },
  raf_simple: { id: "raf_simple", title: "Раф ванильный", type: "raf", cafe: "Simple Coffee", desc: "Сливочный кофе с ванильным акцентом.", img: "assets/raf.svg", price: 250 },
  latte_duo: { id: "latte_duo", title: "Латте", type: "latte", cafe: "DUO", desc: "Сбалансированный вкус с бархатным молоком.", img: "assets/latte.svg", price: 220 },
  cappuccino_duo: { id: "cappuccino_duo", title: "Капучино", type: "cappuccino", cafe: "DUO", desc: "Насыщенный эспрессо и воздушная молочная шапка.", img: "assets/cappuccino.svg", price: 210 },
  raf_duo: { id: "raf_duo", title: "Раф", type: "raf", cafe: "DUO", desc: "Кремовая текстура и деликатная сладость.", img: "assets/raf.svg", price: 260 },
  latte_drinkit: { id: "latte_drinkit", title: "Латте", type: "latte", cafe: "Drinkit", desc: "Фирменный латте в стиле Drinkit.", img: "assets/latte.svg", price: 230 },
  cappuccino_drinkit: { id: "cappuccino_drinkit", title: "Капучино", type: "cappuccino", cafe: "Drinkit", desc: "Яркий кофе и плотная молочная пена.", img: "assets/cappuccino.svg", price: 220 },
  raf_drinkit: { id: "raf_drinkit", title: "Раф карамельный", type: "raf", cafe: "Drinkit", desc: "Сливочный раф с карамельным сиропом.", img: "assets/raf.svg", price: 270 },
};

const PRICE_RULES = {
  size: { "0.2": 0, "0.3": 30, "0.4": 55 },
  syrup: { none: 0, vanilla: 25, caramel: 25 },
  milk: { normal: 0, oat: 40 },
};

const CAFES = [
  { code: "simple", name: "Simple Coffee", rating: "4.8", eta: "8-12 мин", coords: [56.8431, 60.6013], menuCode: "simple" },
  { code: "duo", name: "DUO", rating: "4.7", eta: "10-14 мин", coords: [56.8327, 60.6214], menuCode: "duo" },
  { code: "drinkit", name: "Drinkit", rating: "4.9", eta: "7-11 мин", coords: [56.8492, 60.6078], menuCode: "drinkit" },
  { code: "doubleby", name: "Doubleby Coffee Shop", rating: "4.6", eta: "10-15 мин", coords: [56.8447, 60.6142], menuCode: "simple" },
  { code: "coffee-like", name: "Coffee Like", rating: "4.7", eta: "9-14 мин", coords: [56.8532, 60.5974], menuCode: "drinkit" },
  { code: "coffee-way", name: "Coffee Way", rating: "4.5", eta: "12-18 мин", coords: [56.8349, 60.6256], menuCode: "duo" },
  { code: "starbucks", name: "Starbucks", rating: "4.6", eta: "8-13 мин", coords: [56.8460, 60.6120], menuCode: "simple" },
  { code: "cupcup", name: "Cup-Cup", rating: "4.5", eta: "10-16 мин", coords: [56.8580, 60.6122], menuCode: "duo" },
  { code: "cofix", name: "Cofix", rating: "4.4", eta: "12-19 мин", coords: [56.8419, 60.6006], menuCode: "drinkit" },
  { code: "coffee-box", name: "Coffee BOX", rating: "4.4", eta: "11-17 мин", coords: [56.8351, 60.6150], menuCode: "simple" },
];

let cafeCardsSingle = [];
let cafeSuffixSingle = "_simple";
let cafeControlsBound = false;

function getFavoritesSingle() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY_SINGLE) || "[]");
  } catch (_) {
    return [];
  }
}

function saveFavoritesSingle(items) {
  localStorage.setItem(FAVORITES_KEY_SINGLE, JSON.stringify(items));
}

function isFavoriteSingle(id) {
  return getFavoritesSingle().some((x) => x.id === id);
}

function toggleFavoriteSingle(productId) {
  const product = PRODUCTS[productId];
  if (!product) return false;
  const list = getFavoritesSingle();
  const index = list.findIndex((x) => x.id === productId);

  if (index >= 0) {
    list.splice(index, 1);
    saveFavoritesSingle(list);
    return false;
  }

  list.push({ id: product.id, title: product.title, cafe: product.cafe, img: product.img, price: product.price });
  saveFavoritesSingle(list);
  return true;
}

function renderFavoritesSingle() {
  const root = document.querySelector("#favoritesRootSingle");
  if (!root) return;
  const items = getFavoritesSingle();

  if (!items.length) {
    root.innerHTML = '<div class="empty">В избранном пока пусто. Добавь напитки на страницах кофеен.</div>';
    return;
  }

  root.innerHTML = items
    .map(
      (x) => `
      <div class="favorite-item">
        <a class="favorite-link" href="#view=product&id=${encodeURIComponent(x.id)}">
          <img src="${x.img}" alt="${x.title}">
          <div>
            <div class="favorite-title">${x.title}</div>
            <div class="muted">${x.cafe}</div>
            <div class="favorite-price">${x.price || 0} ₽</div>
          </div>
        </a>
        <button class="btn btn-ghost danger" data-remove-fav-single="${x.id}">Удалить</button>
      </div>
    `
    )
    .join("");
}

function syncFavCountSingle() {
  const count = getFavoritesSingle().length;
  document.querySelectorAll("[data-fav-count]").forEach((node) => (node.textContent = String(count)));
}

function toastSingle(msg) {
  const t = document.querySelector("#toastSingle");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("is-visible");
  clearTimeout(toastSingle.timer);
  toastSingle.timer = setTimeout(() => t.classList.remove("is-visible"), 2200);
}

function showView(view) {
  document.querySelectorAll(".view").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.view === view);
  });

  // Leaflet в скрытом контейнере может неправильно посчитать размеры.
  // При показе карты принудительно обновляем layout.
  if (view === "map" && leafletInstance) {
    setTimeout(() => leafletInstance.invalidateSize(true), 120);
  }
}

function parseHash() {
  const raw = (location.hash || "").replace(/^#/, "");
  const params = new URLSearchParams(raw);
  const view = params.get("view") || "map";
  const code = params.get("code") || "";
  const id = params.get("id") || "";
  return { view, code, id };
}

function getCafeByCode(code) {
  return CAFES.find((c) => c.code === code) || CAFES[0];
}

function menuSuffixFromMenuCode(menuCode) {
  if (menuCode === "simple") return "_simple";
  if (menuCode === "duo") return "_duo";
  return "_drinkit";
}

function buildCafeMenuCards(menuCode) {
  const suffix = menuSuffixFromMenuCode(menuCode);
  const products = Object.values(PRODUCTS).filter((p) => p.id.endsWith(suffix));

  return products
    .map((p) => {
      const active = isFavoriteSingle(p.id);
      return `
        <a class="product-card" href="#view=product&id=${encodeURIComponent(p.id)}" data-product-card-single data-product-id="${p.id}">
          <img class="product-image" src="${p.img}" alt="${p.title}">
          <button class="fav-btn ${active ? "is-active" : ""}" data-fav-id-single="${p.id}" aria-label="В избранное">♡</button>
          <div class="product-info">
            <h3 class="product-title">${p.title}</h3>
            <p class="product-sub">${p.desc}</p>
          </div>
        </a>
      `;
    })
    .join("");
}

function renderCafeView(cafeCode) {
  const viewCafe = getCafeByCode(cafeCode);
  const cafeTitle = document.querySelector("#cafeTitle");
  const cafeMeta = document.querySelector("#cafeMeta");
  if (cafeTitle) cafeTitle.textContent = viewCafe.name;

  const isDemo = viewCafe.code !== viewCafe.menuCode;
  if (cafeMeta) {
    cafeMeta.innerHTML = `Рейтинг ${viewCafe.rating} · ${viewCafe.eta} ${isDemo ? `<span class="demo-pill">Демо меню</span>` : ""}`;
  }

  const grid = document.querySelector("#singleMenuGrid");
  if (!grid) return;
  grid.innerHTML = buildCafeMenuCards(viewCafe.menuCode);

  cafeCardsSingle = Array.from(grid.querySelectorAll("[data-product-card-single]"));
  cafeSuffixSingle = menuSuffixFromMenuCode(viewCafe.menuCode);

  applyCafeFiltersSingle();
}

function applyCafeFiltersSingle() {
  const search = document.querySelector("#menuSearchSingle");
  const activeFilter = document.querySelector('[data-filter].is-active')?.dataset.filter || "all";
  const text = (search?.value || "").trim().toLowerCase();

  cafeCardsSingle.forEach((card) => {
    const id = card.dataset.productId;
    const product = PRODUCTS[id];
    if (!product) return;
    const textMatch = `${product.title} ${product.desc}`.toLowerCase().includes(text);
    const typeMatch = activeFilter === "all" || product.type === activeFilter;
    const cafeMatch = id.endsWith(cafeSuffixSingle);
    card.style.display = textMatch && typeMatch && cafeMatch ? "" : "none";
  });
}

function bindCafeSingleFilterControls() {
  if (cafeControlsBound) return;
  cafeControlsBound = true;

  const search = document.querySelector("#menuSearchSingle");
  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  if (!search || !buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      applyCafeFiltersSingle();
    });
  });

  search.addEventListener("input", () => applyCafeFiltersSingle());
}

function readSingleOption(name) {
  return document.querySelector(`input[name="${name}Single"]:checked`)?.value;
}

function renderProductView(productId) {
  const title = document.querySelector("#productTitleSingle");
  const desc = document.querySelector("#productDescSingle");
  const img = document.querySelector("#productImageSingle");
  const base = document.querySelector("#basePriceSingle");
  const total = document.querySelector("#totalPriceSingle");
  const orderBtn = document.querySelector("#orderBtnSingle");

  const product = PRODUCTS[productId];
  if (!product) {
    if (title) title.textContent = "Товар не найден";
    return;
  }

  if (img) {
    img.src = product.img;
    img.alt = product.title;
  }
  if (title) title.textContent = `${product.title} · ${product.cafe}`;
  if (desc) desc.textContent = product.desc;
  if (base) base.textContent = `${product.price} ₽`;

  function recalc() {
    const size = readSingleOption("size");
    const syrup = readSingleOption("syrup");
    const milk = readSingleOption("milk");
    const sum =
      product.price +
      PRICE_RULES.size[size] +
      PRICE_RULES.syrup[syrup] +
      PRICE_RULES.milk[milk];
    if (total) total.textContent = `${sum} ₽`;
  }

  document.querySelectorAll('input[name="sizeSingle"], input[name="syrupSingle"], input[name="milkSingle"]').forEach((el) => {
    el.addEventListener("change", recalc);
  });
  recalc();

  orderBtn?.addEventListener("click", () => {
    localStorage.setItem("coffee_last_order_v1_single", JSON.stringify({ productId, at: new Date().toISOString() }));
    document.querySelector("#orderModalSingle")?.classList.add("is-open");
  }, { once: true });
}

function bindSingleOrderModal() {
  document.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("[data-modal-close-single]");
    if (!closeBtn) return;
    document.querySelector("#orderModalSingle")?.classList.remove("is-open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document.querySelector("#orderModalSingle")?.classList.remove("is-open");
  });
}

let leafletInstance = null;

function initLeafletSingle() {
  const node = document.querySelector("#cityMapSingle");
  if (!node || typeof L === "undefined") return;
  if (leafletInstance) return;

  const map = L.map("cityMapSingle", { zoomControl: true }).setView([56.8389, 60.6057], 12);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap",
  }).addTo(map);

  CAFES.forEach((c) => {
    const letter = (c.name || "?").trim().slice(0, 1).toUpperCase();
    const isMain = c.code === "drinkit" || c.code === "simple" || c.code === "duo";
    const icon = L.divIcon({
      className: "",
      html: `<div class="cafe-pin ${isMain ? "is-main" : ""}">${letter}</div>`,
      iconSize: [42, 42],
      iconAnchor: [21, 21],
      popupAnchor: [0, -18],
    });

    const marker = L.marker(c.coords, { icon }).addTo(map);
    marker.bindPopup(
      `<b>${c.name}</b><br/>Рейтинг ${c.rating}<br/>${c.eta}<br/><a href="#view=cafe&code=${encodeURIComponent(c.code)}">Открыть меню</a>`
    );

    marker.on("click", () => {
      // Небольшой UX-эффект: подсветим карточку (если она есть)
      document.querySelectorAll("[data-cafe-card-single]").forEach((el) => el.classList.remove("is-highlight"));
      document.querySelector(`[data-cafe-card-single="${c.code}"]`)?.classList.add("is-highlight");

      // Основное требование: клик по пину ведет в меню
      location.hash = `#view=cafe&code=${encodeURIComponent(c.code)}`;
    });
  });

  leafletInstance = map;
}

function renderCafeListSingle() {
  const root = document.querySelector("#singleCafeList");
  if (!root) return;

  root.innerHTML = CAFES.map((c) => {
    const isDemo = c.code !== c.menuCode;
    const demo = isDemo ? `<span class="demo-pill" style="margin-left: 8px;">Демо меню</span>` : "";
    return `
      <a class="cafe-card" href="#view=cafe&code=${encodeURIComponent(c.code)}" data-cafe-card-single="${c.code}">
        <div class="cafe-title">${c.name}</div>
        <div class="cafe-meta">Рейтинг ${c.rating} · ${c.eta}${demo}</div>
      </a>
    `;
  }).join("");
}

function bindSingleFavButtons() {
  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-fav-id-single]");
    if (!btn) return;

    event.preventDefault();
    event.stopPropagation();
    const added = toggleFavoriteSingle(btn.dataset.favIdSingle);
    syncFavCountSingle();
    // Подкрасим текущую кнопку
    const active = isFavoriteSingle(btn.dataset.favIdSingle);
    btn.classList.toggle("is-active", active);
    toastSingle(added ? "Добавлено в избранное" : "Удалено из избранного");

    // Если пользователь был на избранном — перерисуем
    const view = parseHash().view;
    if (view === "favorites") renderFavoritesSingle();
  });

  document.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-remove-fav-single]");
    if (!remove) return;
    const id = remove.dataset.removeFavSingle;
    const next = getFavoritesSingle().filter((x) => x.id !== id);
    saveFavoritesSingle(next);
    syncFavCountSingle();
    toastSingle("Товар удален");
    renderFavoritesSingle();
  });
}

function initRouter() {
  function navigate() {
    const { view, code, id } = parseHash();
    showView(view);
    syncFavCountSingle();

    if (view === "map") {
      renderCafeListSingle();
      // карта инициализируется один раз
      initLeafletSingle();
      return;
    }
    if (view === "favorites") {
      renderFavoritesSingle();
      return;
    }
    if (view === "cafe") {
      renderCafeView(code || "simple");
      return;
    }
    if (view === "product") {
      renderProductView(id);
      return;
    }
    showView("map");
  }

  window.addEventListener("hashchange", navigate);
  navigate();
}

document.addEventListener("DOMContentLoaded", () => {
  bindSingleFavButtons();
  bindSingleOrderModal();
  syncFavCountSingle();
  bindCafeSingleFilterControls();
  initRouter();
  initLeafletSingle();
});

