const FAVORITES_KEY = "coffee_favorites_v2";
const ORDER_KEY = "coffee_last_order_v1";

const PRODUCTS = {
  latte_simple: { id: "latte_simple", title: "Латте", type: "latte", cafe: "Simple Coffee", desc: "Мягкий эспрессо с молоком и нежной пеной.", img: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80", price: 210 },
  cappuccino_simple: { id: "cappuccino_simple", title: "Капучино", type: "cappuccino", cafe: "Simple Coffee", desc: "Классический капучино с плотной текстурой пены.", img: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=80", price: 200 },
  raf_simple: { id: "raf_simple", title: "Раф ванильный", type: "raf", cafe: "Simple Coffee", desc: "Сливочный кофе с ванильным акцентом.", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80", price: 250 },
  latte_duo: { id: "latte_duo", title: "Латте", type: "latte", cafe: "DUO", desc: "Сбалансированный вкус с бархатным молоком.", img: "https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=900&q=80", price: 220 },
  cappuccino_duo: { id: "cappuccino_duo", title: "Капучино", type: "cappuccino", cafe: "DUO", desc: "Насыщенный эспрессо и воздушная молочная шапка.", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80", price: 210 },
  raf_duo: { id: "raf_duo", title: "Раф", type: "raf", cafe: "DUO", desc: "Кремовая текстура и деликатная сладость.", img: "https://images.unsplash.com/photo-1522992319-0365e5f11656?auto=format&fit=crop&w=900&q=80", price: 260 },
  latte_drinkit: { id: "latte_drinkit", title: "Латте", type: "latte", cafe: "Drinkit", desc: "Фирменный латте в стиле Drinkit.", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80", price: 230 },
  cappuccino_drinkit: { id: "cappuccino_drinkit", title: "Капучино", type: "cappuccino", cafe: "Drinkit", desc: "Яркий кофе и плотная молочная пена.", img: "https://images.unsplash.com/photo-1494314671902-399b18174975?auto=format&fit=crop&w=900&q=80", price: 220 },
  raf_drinkit: { id: "raf_drinkit", title: "Раф карамельный", type: "raf", cafe: "Drinkit", desc: "Сливочный раф с карамельным сиропом.", img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80", price: 270 },
};

const CAFE_META = {
  simple: { title: "Simple Coffee", rating: "4.8", eta: "8-12 мин", page: "cafe-simple.html" },
  duo: { title: "DUO", rating: "4.7", eta: "10-14 мин", page: "cafe-duo.html" },
  drinkit: { title: "Drinkit", rating: "4.9", eta: "7-11 мин", page: "cafe-drinkit.html" },
};

// Список кофеен для карты (популярные сети + демо-меню для учебного проекта).
// Для большинства кофеен показываем "демо меню" из одного из трех шаблонов.
const CAFES = [
  { code: "simple", name: "Simple Coffee", rating: "4.8", eta: "8-12 мин", coords: [56.8431, 60.6013], menuCode: "simple" },
  { code: "duo", name: "DUO", rating: "4.7", eta: "10-14 мин", coords: [56.8327, 60.6214], menuCode: "duo" },
  { code: "drinkit", name: "Drinkit", rating: "4.9", eta: "7-11 мин", coords: [56.8492, 60.6078], menuCode: "drinkit" },

  // Дополнительные популярные кофейни (демо-меню подставляется из одного из шаблонов).
  { code: "doubleby", name: "Doubleby Coffee Shop", rating: "4.6", eta: "10-15 мин", coords: [56.8447, 60.6142], menuCode: "simple" },
  { code: "coffee-like", name: "Coffee Like", rating: "4.7", eta: "9-14 мин", coords: [56.8532, 60.5974], menuCode: "drinkit" },
  { code: "coffee-way", name: "Coffee Way", rating: "4.5", eta: "12-18 мин", coords: [56.8349, 60.6256], menuCode: "duo" },
  { code: "starbucks", name: "Starbucks", rating: "4.6", eta: "8-13 мин", coords: [56.8460, 60.6120], menuCode: "simple" },
  { code: "cupcup", name: "Cup-Cup", rating: "4.5", eta: "10-16 мин", coords: [56.8580, 60.6122], menuCode: "duo" },
  { code: "cofix", name: "Cofix", rating: "4.4", eta: "12-19 мин", coords: [56.8419, 60.6006], menuCode: "drinkit" },
  { code: "coffee-box", name: "Coffee BOX", rating: "4.4", eta: "11-17 мин", coords: [56.8351, 60.6150], menuCode: "simple" },
];

function getCafeByCode(code) {
  return CAFES.find((c) => c.code === code);
}

function getCafeMenuLink(cafeCode) {
  const cafe = getCafeByCode(cafeCode);
  if (!cafe) return null;
  return CAFE_META[cafe.menuCode]?.page || null;
}

const PRICE_RULES = {
  size: { "0.2": 0, "0.3": 30, "0.4": 55 },
  syrup: { none: 0, vanilla: 25, caramel: 25 },
  milk: { normal: 0, oat: 40 },
};

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  } catch (_) {
    return [];
  }
}

function saveFavorites(items) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
}

function isFavorite(id) {
  return getFavorites().some((x) => x.id === id);
}

function toggleFavorite(productId) {
  const product = PRODUCTS[productId];
  if (!product) return false;
  const list = getFavorites();
  const index = list.findIndex((x) => x.id === productId);
  if (index >= 0) {
    list.splice(index, 1);
    saveFavorites(list);
    return false;
  }
  list.push({
    id: product.id,
    title: product.title,
    cafe: product.cafe,
    img: product.img,
    link: `product.html?id=${product.id}`,
    price: product.price,
  });
  saveFavorites(list);
  return true;
}

function syncFavoriteCount() {
  const count = getFavorites().length;
  document.querySelectorAll("[data-fav-count]").forEach((node) => {
    node.textContent = String(count);
  });
}

function paintFavorites() {
  document.querySelectorAll("[data-fav-id]").forEach((btn) => {
    const active = isFavorite(btn.dataset.favId);
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
  syncFavoriteCount();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function bindFavoriteButtons() {
  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-fav-id]");
    if (!btn) return;
    event.preventDefault();
    event.stopPropagation();
    const isAdded = toggleFavorite(btn.dataset.favId);
    paintFavorites();
    renderFavoritesPage();
    showToast(isAdded ? "Добавлено в избранное" : "Удалено из избранного");
  });
}

function bindFavoriteRemoval() {
  document.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-remove-fav]");
    if (!removeBtn) return;
    const id = removeBtn.dataset.removeFav;
    const next = getFavorites().filter((x) => x.id !== id);
    saveFavorites(next);
    renderFavoritesPage();
    paintFavorites();
    showToast("Товар удален");
  });
}

function renderFavoritesPage() {
  const root = document.querySelector("#favoritesRoot");
  if (!root) return;
  const items = getFavorites();
  if (!items.length) {
    root.innerHTML = '<div class="empty">В избранном пока пусто. Добавь напитки на страницах кофеен.</div>';
    return;
  }
  root.innerHTML = items.map((x) => `
      <div class="favorite-item">
        <a class="favorite-link" href="${x.link}">
          <img src="${x.img}" alt="${x.title}">
          <div>
            <div class="favorite-title">${x.title}</div>
            <div class="muted">${x.cafe}</div>
            <div class="favorite-price">${x.price || 0} ₽</div>
          </div>
        </a>
        <button class="btn btn-ghost danger" data-remove-fav="${x.id}">Удалить</button>
      </div>`).join("");
}

function renderCafePage() {
  const root = document.querySelector("[data-cafe-page]");
  if (!root) return;
  const cafeCode = root.dataset.cafePage;
  const searchInput = document.querySelector("#menuSearch");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const cards = Array.from(document.querySelectorAll("[data-product-id]"));

  function applyFilters() {
    const text = (searchInput?.value || "").trim().toLowerCase();
    const activeFilter = document.querySelector("[data-filter].is-active")?.dataset.filter || "all";
    cards.forEach((card) => {
      const id = card.dataset.productId;
      const product = PRODUCTS[id];
      if (!product) return;
      const textMatch = `${product.title} ${product.desc}`.toLowerCase().includes(text);
      const typeMatch = activeFilter === "all" || product.type === activeFilter;
      const cafeMatch = product.id.endsWith(`_${cafeCode}`);
      card.style.display = textMatch && typeMatch && cafeMatch ? "" : "none";
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      applyFilters();
    });
  });

  searchInput?.addEventListener("input", applyFilters);
  applyFilters();
}

function renderProductPage() {
  const title = document.querySelector("#productTitle");
  if (!title) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const product = PRODUCTS[id];
  if (!product) {
    title.textContent = "Товар не найден";
    return;
  }
  document.querySelector("#productImage").src = product.img;
  document.querySelector("#productImage").alt = product.title;
  document.querySelector("#productTitle").textContent = `${product.title} - ${product.cafe}`;
  document.querySelector("#productDesc").textContent = product.desc;
  document.querySelector("#basePrice").textContent = `${product.price} ₽`;
  setupPriceCalculator(product);
}

function readOption(name) {
  return document.querySelector(`input[name="${name}"]:checked`)?.value;
}

function setupPriceCalculator(product) {
  const resultNode = document.querySelector("#totalPrice");
  if (!resultNode) return;
  function recalculate() {
    const size = readOption("size");
    const syrup = readOption("syrup");
    const milk = readOption("milk");
    const total = product.price + PRICE_RULES.size[size] + PRICE_RULES.syrup[syrup] + PRICE_RULES.milk[milk];
    resultNode.textContent = `${total} ₽`;
  }
  document.querySelectorAll("input[name='size'], input[name='syrup'], input[name='milk']").forEach((input) => {
    input.addEventListener("change", recalculate);
  });
  recalculate();
}

function openModal() {
  document.querySelector("#orderModal")?.classList.add("is-open");
}

function closeModal() {
  document.querySelector("#orderModal")?.classList.remove("is-open");
}

function bindModal() {
  document.addEventListener("click", (event) => {
    if (event.target.matches("[data-modal-close]")) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
}

function bindDemoOrder() {
  const orderBtn = document.querySelector("#orderBtn");
  if (!orderBtn) return;
  orderBtn.addEventListener("click", () => {
    const id = new URLSearchParams(window.location.search).get("id");
    const product = PRODUCTS[id];
    if (!product) return;
    const payload = { productId: id, product: product.title, size: readOption("size"), syrup: readOption("syrup"), milk: readOption("milk"), at: new Date().toISOString() };
    localStorage.setItem(ORDER_KEY, JSON.stringify(payload));
    openModal();
  });
}

function bindMapCards() {
  document.querySelectorAll("[data-cafe-card]").forEach((card) => {
    card.addEventListener("click", () => {
      const code = card.dataset.cafeCard;
      document.querySelectorAll("[data-cafe-card]").forEach((el) => el.classList.remove("is-highlight"));
      document.querySelector(`[data-cafe-card="${code}"]`)?.classList.add("is-highlight");
    });
  });
}

function renderCafeList() {
  const root = document.querySelector("#cafeList");
  if (!root) return;

  const html = CAFES.map((c) => {
    const menuPage = getCafeMenuLink(c.code) || "index.html";
    const isRealDemo = c.menuCode === c.code;
    const demoLabel = isRealDemo ? "" : `<span class="demo-pill">Демо меню</span>`;
    return `
      <a class="cafe-card" data-cafe-card="${c.code}" href="${menuPage}">
        <div class="cafe-title">${c.name}</div>
        <div class="cafe-meta">
          ${`Рейтинг ${c.rating} · ${c.eta}`} ${demoLabel}
        </div>
      </a>
    `;
  }).join("");

  root.innerHTML = html;
}

function initLeafletMap() {
  const node = document.querySelector("#cityMap");
  if (!node || typeof L === "undefined") return;
  const map = L.map("cityMap", { zoomControl: true }).setView([56.8389, 60.6057], 12);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap" }).addTo(map);
  CAFES.forEach((c) => {
    const menuPage = getCafeMenuLink(c.code);
    const marker = L.marker(c.coords).addTo(map);
    const popupMenuLink = menuPage ? `<a href="${menuPage}">Открыть демо меню</a>` : "";
    const demoHint = c.menuCode !== c.code ? "Демо меню" : "Меню";
    marker.bindPopup(`<b>${c.name}</b><br/>Рейтинг ${c.rating}<br/>${c.eta}<br/>${demoHint}: ${popupMenuLink}`);
    marker.on("click", () => {
      document.querySelectorAll("[data-cafe-card]").forEach((el) => el.classList.remove("is-highlight"));
      document.querySelector(`[data-cafe-card="${c.code}"]`)?.classList.add("is-highlight");
    });
  });
}

function setActiveBottomNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll("[data-nav]").forEach((node) => node.classList.toggle("is-active", node.dataset.nav === page));
}

function hydrateCafeMeta() {
  const cafeCode = document.body.dataset.cafe;
  if (!cafeCode) return;
  const meta = CAFE_META[cafeCode];
  if (!meta) return;
  const badge = document.querySelector("#cafeMeta");
  if (badge) badge.textContent = `Рейтинг ${meta.rating} · ${meta.eta}`;
}

document.addEventListener("DOMContentLoaded", () => {
  bindFavoriteButtons();
  bindFavoriteRemoval();
  bindModal();
  paintFavorites();
  renderFavoritesPage();
  renderCafeList();
  renderCafePage();
  renderProductPage();
  bindDemoOrder();
  bindMapCards();
  initLeafletMap();
  setActiveBottomNav();
  hydrateCafeMeta();
});
