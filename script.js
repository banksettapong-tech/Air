const products = [
  {
    brand: "Daikin",
    name: "Max Inverter Star KF Series",
    type: "wall",
    btu: 12000,
    price: 17700,
    oldPrice: 22700,
    meta: "12,000 BTU • Inverter • ประหยัดไฟเบอร์ 5",
    badge: "ผ่อน 0%",
    badgeClass: "",
    visual: "mini-ac",
    brandKey: "daikin",
  },
  {
    brand: "Daikin",
    name: "Max Inverter Sabai Series",
    type: "wall",
    btu: 12000,
    price: 13893,
    oldPrice: 16900,
    meta: "12,000 BTU • เงียบพิเศษ • เหมาะห้องนอน",
    badge: "ลดแรง",
    badgeClass: "hot",
    visual: "mini-ac slim",
    brandKey: "daikin",
  },
  {
    brand: "Carrier",
    name: "X-Inverter Plus",
    type: "wall",
    btu: 18000,
    price: 19900,
    oldPrice: 24900,
    meta: "18,000 BTU • ดีไซน์พรีเมียม • กระจายลม 4 ทิศ",
    badge: "ขายดี",
    badgeClass: "",
    visual: "mini-ac dark",
    brandKey: "carrier",
    imageClass: "dark",
  },
  {
    brand: "Carrier",
    name: "Copper Ion",
    type: "wall",
    btu: 9000,
    price: 14900,
    oldPrice: 18900,
    meta: "9,000 BTU • ฟิลเตอร์ลดกลิ่น • เหมาะคอนโด",
    badge: "คุ้มสุด",
    badgeClass: "soft",
    visual: "mini-ac classic",
    brandKey: "carrier",
  },
  {
    brand: "Mitsubishi",
    name: "Ceiling Compact Pro",
    type: "ceiling",
    btu: 24000,
    price: 28900,
    oldPrice: 32900,
    meta: "24,000 BTU • เหมาะร้านค้า • ลมกระจายรอบทิศ",
    badge: "ติดตั้งฟรี",
    badgeClass: "",
    visual: "cassette-unit",
    brandKey: "mitsubishi",
  },
  {
    brand: "Haier",
    name: "Air Guard Purifier",
    type: "purifier",
    btu: 9000,
    price: 10990,
    oldPrice: 12490,
    meta: "กรอง PM 2.5 • หน้าจอ AQI • โหมดเงียบ",
    badge: "สุขภาพดี",
    badgeClass: "green",
    visual: "purifier-unit",
    brandKey: "haier",
  },
];

const filters = {
  type: document.getElementById("typeFilter"),
  btu: document.getElementById("btuFilter"),
  brand: document.getElementById("brandFilter"),
  price: document.getElementById("priceFilter"),
};

const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.getElementById("mainNav");
const navLinks = [...document.querySelectorAll(".main-nav a")];

function formatPrice(value) {
  return `฿${value.toLocaleString("th-TH")}`;
}

function productCardTemplate(product) {
  return `
    <article
      class="product-card"
      data-type="${product.type}"
      data-btu="${product.btu}"
      data-brand="${product.brandKey}"
      data-price="${product.price}"
    >
      <div class="promo-badge ${product.badgeClass}">${product.badge}</div>
      <div class="product-image ${product.imageClass ?? ""}">
        <div class="${product.visual}"></div>
      </div>
      <div class="product-copy">
        <p class="product-brand">${product.brand}</p>
        <h4>${product.name}</h4>
        <p class="product-meta">${product.meta}</p>
        <div class="product-price-row">
          <span class="old-price">${formatPrice(product.oldPrice)}</span>
          <strong>${formatPrice(product.price)}</strong>
        </div>
      </div>
      <div class="product-actions">
        <button type="button">ดูรายละเอียด</button>
        <button type="button" class="solid">เพิ่มลงตะกร้า</button>
      </div>
    </article>
  `;
}

function matchesFilter(card) {
  const typeMatch =
    filters.type.value === "all" || card.dataset.type === filters.type.value;
  const btuValue = Number(card.dataset.btu);
  const btuMatch =
    filters.btu.value === "all" || btuValue >= Number(filters.btu.value);
  const brandMatch =
    filters.brand.value === "all" || card.dataset.brand === filters.brand.value;
  const priceMatch =
    filters.price.value === "all" ||
    Number(card.dataset.price) <= Number(filters.price.value);

  return typeMatch && btuMatch && brandMatch && priceMatch;
}

function renderProducts() {
  productGrid.innerHTML = products.map(productCardTemplate).join("");
  const cards = [...document.querySelectorAll(".product-card")];
  let visibleCount = 0;

  cards.forEach((card) => {
    const visible = matchesFilter(card);
    card.classList.toggle("hidden", !visible);
    if (visible) visibleCount += 1;
  });

  emptyState.classList.toggle("hidden", visibleCount > 0);
}

Object.values(filters).forEach((select) => {
  select.addEventListener("change", renderProducts);
});

function closeMobileNav() {
  if (!navToggle || !mainNav) return;
  navToggle.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  mainNav.classList.remove("is-open");
}

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    mainNav.classList.toggle("is-open", isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 740) {
      closeMobileNav();
    }
  });
}

renderProducts();
