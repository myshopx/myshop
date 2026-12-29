const productData = {
  "Смартфон Pro X": {
    icon: "📱",
    desc: "Флагманский смартфон с мощным процессором, ярким AMOLED-экраном 120 Гц и батареей на весь день.",
    specs: [
      ["Экран", "6.7\" AMOLED, 120 Гц"],
      ["Процессор", "8 ядер, 3.2 ГГц"],
      ["Память", "256 ГБ + 12 ГБ RAM"],
      ["Батарея", "5000 мА·ч, зарядка 65 Вт"],
      ["Камера", "50 МП + 12 МП + 8 МП"],
      ["ОС", "Android 15"],
      ["Связь", "5G, Wi-Fi 6, NFC"],
      ["Вес", "198 г"]
    ],
    kit: "Смартфон, кабель USB-C, зарядное устройство 65 Вт, скрепка для SIM, инструкция, гарантийный талон.",
    warranty: "Официальная гарантия 12 месяцев. Возврат в течение 14 дней. Доставка по Москве — в день заказа, по России — от 2 дней.",
    stock: "В наличии на складе — 14 шт. Отправка в день оплаты.",
    similar: ["Ноутбук Air 14", "Смарт-часы Pulse", "Наушники SoundFlow"],
    price: 39990,
    rating: "★★★★★ 4.9 · 128 отзывов"
  },
  "Ноутбук Air 14": {
    icon: "💻",
    desc: "Лёгкий и тихий ноутбук для работы, учёбы и творчества. Отличный экран и долгая батарея.",
    specs: [
      ["Экран", "14\" IPS, 2.8K"],
      ["Процессор", "6 ядер"],
      ["Память", "16 ГБ RAM / 512 ГБ SSD"],
      ["Вес", "1.3 кг"],
      ["Батарея", "до 12 часов"],
      ["Порты", "2×USB-C, USB-A, HDMI"],
      ["ОС", "Windows 11"],
      ["Камера", "Full HD"]
    ],
    kit: "Ноутбук, зарядное устройство USB-C, инструкция, гарантийный талон.",
    warranty: "Официальная гарантия 12 месяцев. Возврат в течение 14 дней. Доставка по Москве — в день заказа, по России — от 2 дней.",
    stock: "В наличии на складе — 7 шт. Отправка в день оплаты.",
    similar: ["Смартфон Pro X", "Наушники SoundFlow", "Колонка BoomBox"],
    price: 54990,
    rating: "★★★★★ 4.8 · 86 отзывов"
  },
  "Наушники SoundFlow": {
    icon: "🎧",
    desc: "Беспроводные наушники с активным шумоподавлением и чистым звуком.",
    specs: [
      ["Тип", "накладные"],
      ["Шумоподавление", "активное (ANC)"],
      ["Батарея", "до 30 часов"],
      ["Bluetooth", "5.3"],
      ["Микрофон", "встроенный, 2 шт."],
      ["Зарядка", "USB-C, 10 мин = 4 часа"],
      ["Вес", "250 г"],
      ["Цвет", "графит"]
    ],
    kit: "Наушники, чехол, кабель USB-C, аудиокабель 3.5 мм, инструкция.",
    warranty: "Официальная гарантия 12 месяцев. Возврат в течение 14 дней. Доставка по Москве — в день заказа, по России — от 2 дней.",
    stock: "В наличии на складе — 23 шт. Отправка в день оплаты.",
    similar: ["Колонка BoomBox", "Смартфон Pro X", "Смарт-часы Pulse"],
    price: 7990,
    rating: "★★★★★ 4.7 · 54 отзыва"
  },
  "Смарт-часы Pulse": {
    icon: "⌚",
    desc: "Умные часы для здоровья и активного образа жизни. Уведомления, пульс, сон.",
    specs: [
      ["Экран", "1.4\" AMOLED"],
      ["Батарея", "до 10 дней"],
      ["Защита", "5 ATM"],
      ["Датчики", "пульс, кислород, сон"],
      ["Совместимость", "iOS / Android"],
      ["Корпус", "алюминий"],
      ["Ремешок", "силикон, 20 мм"],
      ["Вес", "38 г"]
    ],
    kit: "Часы, ремешок, зарядная станция, инструкция.",
    warranty: "Официальная гарантия 12 месяцев. Возврат в течение 14 дней. Доставка по Москве — в день заказа, по России — от 2 дней.",
    stock: "В наличии на складе — 9 шт. Отправка в день оплаты.",
    similar: ["Смартфон Pro X", "Наушники SoundFlow", "Экшн-камера GoPro"],
    price: 12990,
    rating: "★★★★☆ 4.5 · 41 отзыв"
  },
  "Колонка BoomBox": {
    icon: "🔊",
    desc: "Портативная колонка с громким звуком, водозащитой и долгой батареей.",
    specs: [
      ["Мощность", "30 Вт"],
      ["Батарея", "до 20 часов"],
      ["Защита", "IPX7"],
      ["Bluetooth", "5.2"],
      ["Вес", "800 г"],
      ["Режим стерео", "есть"],
      ["Зарядка", "USB-C"],
      ["Цвет", "чёрный"]
    ],
    kit: "Колонка, кабель USB-C, ремешок, инструкция.",
    warranty: "Официальная гарантия 12 месяцев. Возврат в течение 14 дней. Доставка по Москве — в день заказа, по России — от 2 дней.",
    stock: "В наличии на складе — 18 шт. Отправка в день оплаты.",
    similar: ["Наушники SoundFlow", "Смарт-часы Pulse", "Экшн-камера GoPro"],
    price: 5990,
    rating: "★★★★★ 4.8 · 63 отзыва"
  },
  "Экшн-камера GoPro": {
    icon: "📷",
    desc: "Компактная экшн-камера для съёмки в 4K. Водонепроницаемая и ударопрочная.",
    specs: [
      ["Видео", "4K 60 fps"],
      ["Фото", "20 МП"],
      ["Защита", "до 10 м без бокса"],
      ["Стабилизация", "электронная"],
      ["Батарея", "до 90 минут"],
      ["Память", "microSD до 256 ГБ"],
      ["Экран", "2\" сенсорный"],
      ["Вес", "125 г"]
    ],
    kit: "Камера, аккумулятор, кабель USB-C, крепление, инструкция.",
    warranty: "Официальная гарантия 12 месяцев. Возврат в течение 14 дней. Доставка по Москве — в день заказа, по России — от 2 дней.",
    stock: "В наличии на складе — 5 шт. Отправка в день оплаты.",
    similar: ["Смарт-часы Pulse", "Колонка BoomBox", "Смартфон Pro X"],
    price: 29990,
    rating: "★★★★★ 4.6 · 37 отзывов"
  }
};

// Reveal
document.querySelectorAll(".section, .feature, .product, .review, .info-card, .faq__item").forEach(el => el.classList.add("reveal"));
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal--visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// === ТЕМЫ: 4 кнопки-иконки ===
const themeButtons = document.querySelectorAll("[data-theme-btn]");
const snow = document.getElementById("snow");

function createSnow() {
  if (!snow) return;
  snow.innerHTML = "";
  for (let i = 0; i < 28; i++) {
    const flake = document.createElement("span");
    flake.className = "snow__flake";
    flake.textContent = Math.random() > 0.5 ? "❄" : "•";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = 10 + Math.random() * 14 + "px";
    flake.style.animationDuration = 6 + Math.random() * 8 + "s";
    flake.style.animationDelay = -Math.random() * 10 + "s";
    snow.appendChild(flake);
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  themeButtons.forEach(btn => {
    btn.classList.toggle("theme-dot--active", btn.dataset.themeBtn === theme);
  });

  if (theme === "newyear-dark" || theme === "newyear-light") {
    createSnow();
  } else if (snow) {
    snow.innerHTML = "";
  }

  try { localStorage.setItem("myshop-theme", theme); } catch (e) {}
}

const savedTheme = (() => { try { return localStorage.getItem("myshop-theme"); } catch (e) { return null; } })();
const allowedThemes = ["dark", "light", "newyear-dark", "newyear-light"];
applyTheme(allowedThemes.includes(savedTheme) ? savedTheme : "dark");

themeButtons.forEach(btn => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeBtn));
});

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  themeButtons.forEach(btn => {
    btn.classList.toggle("theme-dot--active", btn.dataset.themeBtn === theme);
  });

  if (theme === "newyear-dark" || theme === "newyear-light") {
    createSnow();
  } else if (snow) {
    snow.innerHTML = "";
  }

  try { localStorage.setItem("myshop-theme", theme); } catch (e) {}
}

const savedTheme = (() => { try { return localStorage.getItem("myshop-theme"); } catch (e) { return null; } })();
const allowedThemes = ["dark", "light", "newyear-dark", "newyear-light"];
applyTheme(allowedThemes.includes(savedTheme) ? savedTheme : "dark");

themeButtons.forEach(btn => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeBtn));
});
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  if (theme === "newyear-dark" || theme === "newyear-light") {
    createSnow();
  } else if (snow) {
    snow.innerHTML = "";
  }

  if (themeSelect) themeSelect.value = theme;
  try { localStorage.setItem("myshop-theme", theme); } catch (e) {}
}

const savedTheme = (() => { try { return localStorage.getItem("myshop-theme"); } catch (e) { return null; } })();
const allowedThemes = ["dark", "light", "newyear-dark", "newyear-light"];
applyTheme(allowedThemes.includes(savedTheme) ? savedTheme : "dark");

if (themeSelect) {
  themeSelect.addEventListener("change", () => applyTheme(themeSelect.value));
}

// Тост
function showToast(message, options = {}) {
  const { title = "Готово", type = "success", icon = "✓", duration = 3500 } = options;
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <div class="toast__icon">${icon}</div>
    <div class="toast__body">
      <div class="toast__title">${title}</div>
      <div class="toast__msg">${message}</div>
    </div>
    <button class="toast__close" aria-label="Закрыть">×</button>
  `;
  container.appendChild(toast);
  const remove = () => { if (toast.isConnected) toast.remove(); };
  const timer = setTimeout(remove, duration);
  toast.querySelector(".toast__close").addEventListener("click", () => {
    clearTimeout(timer);
    remove();
  });
}

// Успешный заказ
function showOrderSuccess(total, count) {
  const modal = document.createElement("div");
  modal.className = "success-modal";
  modal.innerHTML = `
    <div class="success-modal__content">
      <div class="success-modal__check">✓</div>
      <h3>Заказ оформлен!</h3>
      <p>Спасибо за покупку. Мы уже собираем ваш заказ и скоро свяжемся для подтверждения.</p>
      <div class="success-modal__details">
        <div><span>Товаров:</span><strong>${count} шт.</strong></div>
        <div><span>Сумма:</span><strong>${total.toLocaleString("ru-RU")} ₽</strong></div>
        <div><span>Номер заказа:</span><strong>#${Math.floor(100000 + Math.random() * 900000)}</strong></div>
      </div>
      <button class="btn btn--full success-modal__btn">Отлично</button>
    </div>
  `;
  document.body.appendChild(modal);
  document.body.style.overflow = "hidden";

  const close = () => {
    modal.remove();
    document.body.style.overflow = "";
  };
  modal.querySelector(".success-modal__btn").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", function esc(e) {
    if (e.key === "Escape") { close(); document.removeEventListener("keydown", esc); }
  });
}

// Скролл
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("to-top--visible", window.scrollY > 400);
}, { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Фильтры
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("filter-btn--active"));
    btn.classList.add("filter-btn--active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".product").forEach(card => {
      card.style.display = (filter === "all" || card.dataset.category === filter) ? "flex" : "none";
    });
  });
});

// Бренды
document.querySelectorAll("[data-brand]").forEach(btn => {
  btn.addEventListener("click", () => {
    const brand = btn.dataset.brand;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("filter-btn--active"));
    const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
    if (allBtn) allBtn.classList.add("filter-btn--active");

    let found = 0;
    document.querySelectorAll(".product").forEach(card => {
      const match = card.dataset.brand === brand;
      card.style.display = match ? "flex" : "none";
      if (match) found++;
    });

    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    showToast(
      found ? `Показаны товары бренда ${brand}` : `Товаров ${brand} пока нет`,
      { title: brand, icon: "🏷️", type: "gold" }
    );
    if (!found) document.querySelectorAll(".product").forEach(c => c.style.display = "flex");
  });
});

// Модалка товара
const modal = document.getElementById("productModal");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalRating = document.getElementById("modalRating");
const modalDesc = document.getElementById("modalDesc");
const modalSpecs = document.getElementById("modalSpecs");
const modalKit = document.getElementById("modalKit");
const modalWarranty = document.getElementById("modalWarranty");
const modalStock = document.getElementById("modalStock");
const modalSimilar = document.getElementById("modalSimilar");
const modalPrice = document.getElementById("modalPrice");
const modalClose = document.getElementById("modalClose");
const modalAddToCart = document.getElementById("modalAddToCart");
const qtyMinus = document.getElementById("qtyMinus");
const qtyPlus = document.getElementById("qtyPlus");
const qtyValue = document.getElementById("qtyValue");

let currentProduct = null;
let currentQty = 1;

function openProduct(name) {
  const data = productData[name];
  if (!data) return;
  currentProduct = name;
  currentQty = 1;
  modalIcon.textContent = data.icon;
  modalTitle.textContent = name;
  modalRating.textContent = data.rating;
  modalDesc.textContent = data.desc;
  modalSpecs.innerHTML = data.specs.map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join("");
  modalKit.textContent = data.kit;
  modalWarranty.textContent = data.warranty;
  modalStock.textContent = data.stock;
  modalPrice.textContent = data.price.toLocaleString("ru-RU") + " ₽";
  qtyValue.textContent = "1";

  modalSimilar.innerHTML = data.similar.map(simName => {
    const sim = productData[simName];
    if (!sim) return "";
    return `
      <button class="similar__item" data-similar="${simName}">
        <span class="similar__icon">${sim.icon}</span>
        <span class="similar__name">${simName}</span>
        <span class="similar__price">${sim.price.toLocaleString("ru-RU")} ₽</span>
      </button>
    `;
  }).join("");

  modalSimilar.querySelectorAll("[data-similar]").forEach(b => {
    b.addEventListener("click", () => openProduct(b.dataset.similar));
  });

  modal.classList.add("modal--open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("modal--open");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-product]").forEach(btn => {
  btn.addEventListener("click", () => openProduct(btn.dataset.product));
});
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
qtyMinus.addEventListener("click", () => { if (currentQty > 1) { currentQty--; qtyValue.textContent = currentQty; } });
qtyPlus.addEventListener("click", () => { currentQty++; qtyValue.textContent = currentQty; });
modalAddToCart.addEventListener("click", () => {
  if (!currentProduct) return;
  const data = productData[currentProduct];
  addToCart(currentProduct, data.price, currentQty, data.icon);
  closeModal();
});

// Корзина
const cart = [];
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const cartOpenBtn = document.getElementById("cartOpenBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

function openCart() { cartDrawer.classList.add("cart-drawer--open"); document.body.style.overflow = "hidden"; }
function closeCart() { cartDrawer.classList.remove("cart-drawer--open"); document.body.style.overflow = ""; }
cartOpenBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function addToCart(name, price, qty, icon) {
  const existing = cart.find(item => item.name === name);
  if (existing) existing.qty += qty;
  else cart.push({ name, price, qty, icon });
  renderCart();
  showToast(`«${name}» × ${qty}`, { title: "Добавлено в корзину", icon: "🛒", type: "success" });
}

function removeFromCart(name) {
  const idx = cart.findIndex(item => item.name === name);
  if (idx !== -1) { cart.splice(idx, 1); renderCart(); }
}

function changeQty(name, delta) {
  const item = cart.find(i => i.name === name);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(name);
  else renderCart();
}

function renderCart() {
  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  cartCountEl.textContent = totalCount;
  cartTotalEl.textContent = totalPrice.toLocaleString("ru-RU") + " ₽";

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Корзина пока пуста. Добавьте что-нибудь из каталога 😉</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item__icon">${item.icon}</div>
      <div class="cart-item__info">
        <div class="cart-item__name">${item.name}</div>
        <div class="cart-item__price">${item.price.toLocaleString("ru-RU")} ₽ × ${item.qty}</div>
      </div>
      <div class="cart-item__qty">
        <button data-qty-minus="${item.name}">−</button>
        <span>${item.qty}</span>
        <button data-qty-plus="${item.name}">+</button>
      </div>
      <button class="cart-item__remove" data-remove="${item.name}">×</button>
    </div>
  `).join("");

  cartItemsEl.querySelectorAll("[data-qty-minus]").forEach(b => b.addEventListener("click", () => changeQty(b.dataset.qtyMinus, -1)));
  cartItemsEl.querySelectorAll("[data-qty-plus]").forEach(b => b.addEventListener("click", () => changeQty(b.dataset.qtyPlus, 1)));
  cartItemsEl.querySelectorAll("[data-remove]").forEach(b => b.addEventListener("click", () => removeFromCart(b.dataset.remove)));
}

document.querySelectorAll("[data-add]").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.add;
    const data = productData[name];
    if (!data) return;
    addToCart(name, data.price, 1, data.icon);
  });
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Корзина пуста", { title: "Добавьте товар", icon: "🛒", type: "gold" });
    return;
  }
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  cart.length = 0;
  renderCart();
  closeCart();
  showOrderSuccess(total, count);
});

// FAQ
document.querySelectorAll(".faq__question").forEach(q => {
  q.addEventListener("click", () => q.parentElement.classList.toggle("faq__item--open"));
});

// Форма
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("nameInput").value.trim();
  const contact = document.getElementById("contactInput").value.trim();
  if (!name || !contact) {
    showToast("Заполните имя и контакт", { title: "Проверьте форму", icon: "✍️", type: "gold" });
    return;
  }
  const submitBtn = contactForm.querySelector("button[type=submit]");
  submitBtn.textContent = "Отправлено ✓";
  submitBtn.disabled = true;
  showToast(`Спасибо, ${name}! Мы скоро свяжемся с вами.`, { title: "Заявка отправлена", icon: "📩", type: "success" });
  setTimeout(() => {
    contactForm.reset();
    submitBtn.textContent = "Отправить";
    submitBtn.disabled = false;
  }, 1200);
});
