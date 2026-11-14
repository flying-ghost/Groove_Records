/* Скрипты магазина */

/* ДАННЫЕ: пластинки */
/* Обложки по жанрам */
const COVERS = {
  'ДЖАЗ':        'img/cover-jazz.jpg',
  'РОК':         'img/cover-rock.jpg',
  'КЛАССИКА':    'img/cover-classic.jpg',
  'ЭЛЕКТРОНИКА': 'img/cover-electronic.jpg',
};

const RECORDS = [
  { id:'VM-001', title:'Kind of Blue',              artist:'Miles Davis',    genre:'ДЖАЗ',        year:1959, price:4200, format:'Long Play', label:'Columbia Records',      country:'США',            condition:'Mint',      desc:'Один из самых продаваемых джазовых альбомов в истории. Переиздание на 180-граммовом виниле.' },
  { id:'VM-002', title:'The Dark Side of the Moon', artist:'Pink Floyd',     genre:'РОК',         year:1973, price:5800, format:'Long Play', label:'Harvest Records',       country:'Великобритания', condition:'Near Mint', desc:'Один из самых продаваемых альбомов всех времён. Переиздание к 50-летию на цветном виниле.' },
  { id:'VM-003', title:'Blue Train',                artist:'John Coltrane',  genre:'ДЖАЗ',        year:1957, price:3900, format:'Long Play', label:'Blue Note Records',     country:'США',            condition:'VG+',       desc:'Единственный альбом Колтрейна на лейбле Blue Note. Классика хард-бопа.' },
  { id:'VM-004', title:'Rumours',                   artist:'Fleetwood Mac',  genre:'РОК',         year:1977, price:4500, format:'Long Play', label:'Warner Bros. Records',  country:'США',            condition:'Mint',      desc:'Один из самых продаваемых альбомов в истории. Переиздание на 45 RPM 180-граммовом виниле.' },
  { id:'VM-005', title:'Autobahn',                  artist:'Kraftwerk',      genre:'ЭЛЕКТРОНИКА', year:1974, price:5200, format:'Long Play', label:'Philips Records',       country:'Германия',       condition:'Near Mint', desc:'Революционный альбом, заложивший основы электронной музыки.' },
  { id:'VM-006', title:'Abbey Road',                artist:'The Beatles',    genre:'РОК',         year:1969, price:6200, format:'Long Play', label:'Apple Records',         country:'Великобритания', condition:'Mint',      desc:'Последний записанный альбом The Beatles. Переиздание 50-летия.' },
  { id:'VM-007', title:'A Love Supreme',            artist:'John Coltrane',  genre:'ДЖАЗ',        year:1965, price:4800, format:'Long Play', label:'Impulse! Records',      country:'США',            condition:'VG+',       desc:'Признанный шедевр и духовное путешествие одного из величайших саксофонистов.' },
  { id:'VM-008', title:'The Planets',               artist:'Gustav Holst',   genre:'КЛАССИКА',    year:1926, price:3500, format:'Long Play', label:'Deutsche Grammophon',   country:'Великобритания', condition:'Near Mint', desc:'Оркестровая сюита, вдохновлённая астрологическими характеристиками планет.' },
];

/* Корзина */
let cart = JSON.parse(localStorage.getItem('gr_cart') || '[]');

function saveCart() {
  localStorage.setItem('gr_cart', JSON.stringify(cart));
  updateCartBadges();
}

function updateCartBadges() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

function addToCart(id) {
  const rec = RECORDS.find(r => r.id === id);
  if (!rec) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, title: rec.title, artist: rec.artist, price: rec.price, qty: 1 });
  }
  saveCart();
  showToast(rec.title);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
}

/* Тост */
function showToast(title, message = 'Добавлено:') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.querySelector('.toast-text').firstChild.textContent = message + ' ';
  toast.querySelector('.toast-title').textContent = title;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* Модалка «о нас» */
function openAbout() {
  const overlay = document.getElementById('aboutModal');
  if (overlay) overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeAbout() {
  const overlay = document.getElementById('aboutModal');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* КАТАЛОГ: рендер карточек */
function renderCards(list, container) {
  if (!container) return;
  if (list.length === 0) {
    container.innerHTML = `<div class="catalog-empty" role="status">
      <h2 class="catalog-empty-title">Ничего не найдено</h2>
      <p>Попробуйте изменить запрос или выбрать другой жанр.</p>
    </div>`;
    return;
  }
  container.innerHTML = list.map(r => `
    <div class="vinyl-card" onclick="location.href='product.html?id=${r.id}'">
      <div class="vinyl-card-art">
        <img src="${COVERS[r.genre]}" alt="${r.title}" class="vinyl-cover-img">
        <span class="vinyl-badge">${r.format}</span>
        <span class="vinyl-id">${r.id}</span>
      </div>
      <div class="vinyl-card-body">
        <div class="vinyl-meta">${r.genre} · ${r.year}</div>
        <div class="vinyl-title">${r.title}</div>
        <div class="vinyl-artist">${r.artist}</div>
        <div class="vinyl-card-footer">
          <div class="vinyl-price">${r.price.toLocaleString('ru-RU')} <span>₽</span></div>
          <div class="vinyl-btns">
            <button class="vinyl-icon-btn" title="Подробнее" onclick="event.stopPropagation();location.href='product.html?id=${r.id}'"><img class="icon-image" src="img/icons/eye-icon.png" alt="Подробнее"></button>
            <button class="vinyl-icon-btn" title="В корзину" onclick="event.stopPropagation();addToCart('${r.id}')"><img class="icon-image" src="img/icons/cart-icon.png" alt="В корзину"></button>
          </div>
        </div>
      </div>
    </div>`).join('');
}

/* КАТАЛОГ: фильтрация */
let activeGenre = 'ВСЕ';
let searchQuery = '';
let sortOrder = 'default';

function filterRecords() {
  let list = [...RECORDS];
  if (activeGenre !== 'ВСЕ') list = list.filter(r => r.genre === activeGenre);
  if (searchQuery) {
    const q = searchQuery.trim().toLowerCase();
    list = list.filter(r => r.title.toLowerCase().includes(q) || r.artist.toLowerCase().includes(q));
  }
  if (sortOrder === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (sortOrder === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (sortOrder === 'year-desc') list.sort((a, b) => b.year - a.year);
  if (sortOrder === 'year-asc') list.sort((a, b) => a.year - b.year);
  const container = document.getElementById('catalogGrid');
  renderCards(list, container);
  const word = list.length === 1 ? 'пластинка' : list.length > 1 && list.length < 5 ? 'пластинки' : 'пластинок';
  document.querySelectorAll('#catalogCount, #catalogFound').forEach(el => {
    el.textContent = `Найдено: ${list.length} ${word}`;
  });
}

/* Страница каталога */
function initCatalog() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;

  filterRecords();

  // Жанровые вкладки
  document.querySelectorAll('.genre-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.genre-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeGenre = btn.dataset.genre;
      filterRecords();
    });
  });

  // Поиск
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value;
      filterRecords();
    });
  }

  document.querySelector('.btn-filters')?.addEventListener('click', event => {
    const tabs = document.getElementById('genreTabs');
    tabs.hidden = !tabs.hidden;
    event.currentTarget.setAttribute('aria-expanded', String(!tabs.hidden));
  });

  // Сортировка
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', e => {
      sortOrder = e.target.value;
      filterRecords();
    });
  }
}

/* Страница пластинки */
function initProduct() {
  const params = new URLSearchParams(window.location.search);
  const id  = params.get('id') || 'VM-001';
  const rec = RECORDS.find(r => r.id === id) || RECORDS[0];

  // Заполняем поля
  const set = (sel, val) => { const el = document.querySelector(sel); if (el) el.innerHTML = val; };
  set('#prod-title',     rec.title);
  set('#prod-artist',    rec.artist);
  set('#prod-genre',     rec.genre);
  set('#prod-year',      rec.year);
  set('#prod-price',     rec.price.toLocaleString('ru-RU') + ' ₽');
  set('#prod-label',     rec.label);
  set('#prod-country',   rec.country);
  set('#prod-format',    rec.format);
  set('#prod-condition', rec.condition);
  set('#prod-desc',      rec.desc);

  // Главное фото
  const artEl = document.getElementById('prod-art');
  if (artEl) artEl.innerHTML = `<img src="${COVERS[rec.genre]}" alt="${rec.title}" style="width:100%;height:100%;object-fit:cover;">`;

  // Количество
  let qty = 1;
  const qtyEl = document.getElementById('prod-qty');
  document.getElementById('qty-minus')?.addEventListener('click', () => { qty = Math.max(1, qty-1); if(qtyEl) qtyEl.value = qty; });
  document.getElementById('qty-plus')?.addEventListener('click',  () => { qty++;                     if(qtyEl) qtyEl.value = qty; });

  // В корзину
  document.getElementById('btn-add-cart')?.addEventListener('click', () => {
    for (let i = 0; i < qty; i++) addToCart(rec.id);
  });

  // Избранное
  const wishButton = document.querySelector('.btn-wish');
  if (wishButton) {
    let favorites = JSON.parse(localStorage.getItem('gr_favorites') || '[]');
    const updateWishButton = () => {
      const selected = favorites.includes(rec.id);
      wishButton.setAttribute('aria-pressed', String(selected));
      wishButton.title = selected ? 'Убрать из избранного' : 'В избранное';
      wishButton.setAttribute('aria-label', wishButton.title);
      wishButton.textContent = selected ? '♥' : '♡';
    };
    updateWishButton();
    wishButton.addEventListener('click', () => {
      if (favorites.includes(rec.id)) {
        favorites = favorites.filter(id => id !== rec.id);
        showToast(rec.title, 'Убрано из избранного:');
      } else {
        favorites.push(rec.id);
        showToast(rec.title, 'В избранном:');
      }
      localStorage.setItem('gr_favorites', JSON.stringify(favorites));
      updateWishButton();
    });
  }

  // Ссылка на пластинку
  document.querySelector('.btn-share')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Ссылка скопирована', 'Поделиться:');
    } catch {
      window.prompt('Скопируйте ссылку на пластинку', window.location.href);
    }
  });

  // Похожие
  const related = RECORDS.filter(r => r.id !== rec.id).slice(0, 4);
  renderCards(related, document.getElementById('relatedGrid'));
}

/* Инициализация */
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadges();

  // Модалка «О нас»
  document.querySelectorAll('#btnAbout, #btnAboutHero').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      openAbout();
    });
  });
  document.getElementById('modalClose')?.addEventListener('click', closeAbout);
  document.getElementById('aboutModal')?.addEventListener('click', e => {
    if (e.target.id === 'aboutModal') closeAbout();
  });

  // Страницы
  initCatalog();
  initProduct();

  // Подсвечиваем текущую страницу в меню
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
});
