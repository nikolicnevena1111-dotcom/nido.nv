const ADMIN_PASSCODE = 'nido2026';
const WORKS_STORAGE_KEY = 'nido_nv_works_v1';
const ORDERS_STORAGE_KEY = 'nido_nv_orders_v1';
const AUTH_STORAGE_KEY = 'nido_nv_admin_auth_v1';

const DEFAULT_WORKS = [
  {
    id: 'w1',
    cardTitle: 'Slovo + figurice',
    name: 'Veliko slovo N sa imenom i figuricama',
    price: 2200,
    desc: 'Dekorativno veliko slovo sa imenom, figuricama i detaljima.',
    img: './slike/slika1.jpg'
  },
  {
    id: 'w2',
    cardTitle: 'Oblak i duga',
    name: 'Tablica rođenja (Oblak i duga)',
    price: 1800,
    desc: 'Zidna tablica sa oblacima, dugom, zvezdicama i podacima o rođenju.',
    img: './slike/slika2.jpg'
  },
  {
    id: 'w3',
    cardTitle: 'Mesec i oblak',
    name: 'Tablica rođenja (Mesec i oblak sa postoljem)',
    price: 1900,
    desc: 'Stona tablica sa mesecom, oblakom na postolju i podacima bebe.',
    img: './slike/slika3.jpg'
  },
  {
    id: 'w4',
    cardTitle: 'Slovo sa podacima',
    name: 'Veliko slovo sa podacima i detaljima',
    price: 2300,
    desc: 'Veliko dekorativno slovo sa imenom, podacima o rođenju i motivima.',
    img: './slike/slika4.jpg'
  },
  {
    id: 'w5',
    cardTitle: 'Autić sa priviscima',
    name: 'Tablica rođenja (Autić sa priviscima)',
    price: 2000,
    desc: 'Autić sa visećim pločicama za ime, datum, visinu i težinu.',
    img: './slike/slika5.jpg'
  }
];

function loadWorks() {
  try {
    const raw = localStorage.getItem(WORKS_STORAGE_KEY);
    if (!raw) return [...DEFAULT_WORKS];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_WORKS];
  } catch {
    return [...DEFAULT_WORKS];
  }
}

function saveWorks(works) {
  localStorage.setItem(WORKS_STORAGE_KEY, JSON.stringify(works));
}

function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
}

let works = loadWorks();
let orders = loadOrders();

const stickyHeader = document.getElementById('stickyHeader');
const menuToggleBtn = document.getElementById('menuToggleBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

const galleryGrid = document.getElementById('galleryGrid');
const selectedWorkTitle = document.getElementById('selectedWorkTitle');
const selectedWorkDesc = document.getElementById('selectedWorkDesc');

const childNameInput = document.getElementById('childName');
const birthDateInput = document.getElementById('birthDate');
const birthHeightInput = document.getElementById('birthHeight');
const birthWeightInput = document.getElementById('birthWeight');

const previewCard = document.getElementById('previewCard');
const previewName = document.getElementById('previewName');
const previewMeta = document.getElementById('previewMeta');
const previewColorsBadge = document.getElementById('previewColorsBadge');
const totalPriceEl = document.getElementById('totalPrice');

const color1Label = document.getElementById('color1Label');
const color2Label = document.getElementById('color2Label');
const color1Btns = document.querySelectorAll('#color1Picker .color-dot');
const color2Btns = document.querySelectorAll('#color2Picker .color-dot');

const orderForm = document.getElementById('orderForm');
const modalOverlay = document.getElementById('modalOverlay');
const orderSummaryText = document.getElementById('orderSummaryText');
const closeModalBtn = document.getElementById('closeModal');

// Admin & Login elementi
const openAdminBtn = document.getElementById('openAdminBtn');
const adminModalOverlay = document.getElementById('adminModalOverlay');
const closeAdminModal = document.getElementById('closeAdminModal');
const loginView = document.getElementById('loginView');
const adminPanelView = document.getElementById('adminPanelView');
const loginForm = document.getElementById('loginForm');
const adminPassInput = document.getElementById('adminPass');
const loginError = document.getElementById('loginError');
const logoutBtn = document.getElementById('logoutBtn');
const addWorkForm = document.getElementById('addWorkForm');
const adminWorksList = document.getElementById('adminWorksList');
const adminOrdersList = document.getElementById('adminOrdersList');
const ordersCountEl = document.getElementById('ordersCount');
const clearOrdersBtn = document.getElementById('clearOrdersBtn');
const adminTabs = document.querySelectorAll('.admin-tab');
const adminTabContents = document.querySelectorAll('.admin-tab-content');

if (stickyHeader) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 25) {
      stickyHeader.classList.add('scrolled');
    } else {
      stickyHeader.classList.remove('scrolled');
    }
  });
}

// Padajući meni
if (menuToggleBtn && dropdownMenu) {
  menuToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdownMenu.classList.toggle('open');
    menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  dropdownMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      dropdownMenu.classList.remove('open');
      menuToggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (!dropdownMenu.contains(e.target) && !menuToggleBtn.contains(e.target)) {
      dropdownMenu.classList.remove('open');
      menuToggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

let state = {
  workId: works[0].id,
  workName: works[0].name,
  workDesc: works[0].desc,
  price: String(works[0].price),
  color1Hex: '#ff85b3',
  color1Name: 'Roze',
  color2Hex: '#ffffff',
  color2Name: 'Bela'
};

function renderGallery() {
  if (!galleryGrid) return;
  galleryGrid.innerHTML = '';

  works.forEach((work) => {
    const card = document.createElement('article');
    card.className = `gallery-card ${work.id === state.workId ? 'active' : ''}`;
    card.innerHTML = `
      <div class="img-frame">
        <img src="${work.img}" alt="${work.cardTitle || work.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
        <div class="img-placeholder">
          <svg viewBox="0 0 48 48" class="svg-sticker-lg">
            <circle cx="24" cy="24" r="21" class="sticker-circle"/>
            <path d="M24 12l2.8 7.6L34.4 22l-7.6 2.4L24 32l-2.8-7.6L13.6 22l7.6-2.4L24 12z" class="sticker-fill"/>
          </svg>
          <span>${work.img}</span>
        </div>
      </div>
      <div class="card-body">
        <h3>${work.cardTitle || work.name}</h3>
        <p class="price">${Number(work.price).toLocaleString('sr-RS')} RSD</p>
        <span class="card-action">Prilagodi rad →</span>
      </div>
    `;

    card.addEventListener('click', () => {
      state.workId = work.id;
      state.workName = work.name;
      state.workDesc = work.desc;
      state.price = String(work.price);

      selectedWorkTitle.textContent = state.workName;
      selectedWorkDesc.textContent = state.workDesc;
      totalPriceEl.textContent = `${Number(state.price).toLocaleString('sr-RS')} RSD`;

      renderGallery();
      updatePreview();
      document.getElementById('konfigurator').scrollIntoView({ behavior: 'smooth' });
    });

    galleryGrid.appendChild(card);
  });

  selectedWorkTitle.textContent = state.workName;
  selectedWorkDesc.textContent = state.workDesc;
  totalPriceEl.textContent = `${Number(state.price).toLocaleString('sr-RS')} RSD`;
}

color1Btns.forEach(btn => {
  btn.addEventListener('click', () => {
    color1Btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.color1Hex = btn.dataset.color;
    state.color1Name = btn.dataset.name;
    color1Label.textContent = state.color1Name;
    updatePreview();
  });
});

color2Btns.forEach(btn => {
  btn.addEventListener('click', () => {
    color2Btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.color2Hex = btn.dataset.color;
    state.color2Name = btn.dataset.name;
    color2Label.textContent = state.color2Name;
    updatePreview();
  });
});

function updatePreview() {
  if (!previewCard) return;

  const nameVal = childNameInput.value.trim() || 'Dunja';
  const dateVal = birthDateInput.value.trim() || '21.09.2026.';
  const heightVal = birthHeightInput.value.trim() || '51 cm';
  const weightVal = birthWeightInput.value.trim() || '3620 g';

  previewCard.style.backgroundColor = state.color1Hex;
  previewCard.style.color = state.color2Hex;
  previewCard.style.border = `3px solid ${state.color2Hex}`;

  previewName.textContent = nameVal;
  previewMeta.textContent = `${dateVal} • ${heightVal} • ${weightVal}`;
  previewColorsBadge.textContent = `Boje: ${state.color1Name} + ${state.color2Name}`;
}

[childNameInput, birthDateInput, birthHeightInput, birthWeightInput].forEach(input => {
  if (input) {
    input.addEventListener('input', updatePreview);
  }
});

if (orderForm) {
  orderForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = childNameInput.value.trim();
    const date = birthDateInput.value.trim();
    const height = birthHeightInput.value.trim();
    const weight = birthWeightInput.value.trim();

    let message = `Zdravo nido.nv! Želim da poručim:\n`;
    message += `• Rad: ${state.workName}\n`;
    message += `• Ime: ${name}\n`;
    message += `• Datum: ${date}\n`;
    message += `• Visina: ${height}\n`;
    message += `• Težina: ${weight}\n`;
    message += `• Boja 1: ${state.color1Name}\n`;
    message += `• Boja 2: ${state.color2Name}\n`;
    message += `• Cena: ${Number(state.price).toLocaleString('sr-RS')} RSD`;

    orders.unshift({
      id: Date.now(),
      createdAt: new Date().toLocaleString('sr-RS'),
      message
    });
    saveOrders(orders);

    orderSummaryText.textContent = message;

    try {
      await navigator.clipboard.writeText(message);
    } catch {
      console.log('Potrebno ručno kopiranje');
    }

    modalOverlay.classList.add('open');
  });
}

if (closeModalBtn) {
  closeModalBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('open');
  });
}

// Login & Admin logika
function isAdminLoggedIn() {
  return sessionStorage.getItem(AUTH_STORAGE_KEY) === '1';
}

function syncAdminView() {
  if (!loginView || !adminPanelView) return;
  if (isAdminLoggedIn()) {
    loginView.style.display = 'none';
    adminPanelView.style.display = 'block';
    renderAdminWorks();
    renderAdminOrders();
  } else {
    loginView.style.display = 'block';
    adminPanelView.style.display = 'none';
  }
}

function renderAdminWorks() {
  if (!adminWorksList) return;
  adminWorksList.innerHTML = '';
  works.forEach((w) => {
    const row = document.createElement('div');
    row.className = 'admin-item';
    row.innerHTML = `
      <div class="admin-item-info">
        <strong>${w.cardTitle || w.name}</strong>
        <span>${w.name} • ${Number(w.price).toLocaleString('sr-RS')} RSD</span>
      </div>
      <button type="button" class="btn-del" data-id="${w.id}">Obriši</button>
    `;
    row.querySelector('.btn-del').addEventListener('click', () => {
      if (works.length <= 1) return;
      works = works.filter(item => item.id !== w.id);
      if (state.workId === w.id) {
        state.workId = works[0].id;
        state.workName = works[0].name;
        state.workDesc = works[0].desc;
        state.price = String(works[0].price);
      }
      saveWorks(works);
      renderGallery();
      renderAdminWorks();
      updatePreview();
    });
    adminWorksList.appendChild(row);
  });
}

function renderAdminOrders() {
  if (!ordersCountEl || !adminOrdersList) return;
  ordersCountEl.textContent = String(orders.length);
  adminOrdersList.innerHTML = '';

  if (!orders.length) {
    adminOrdersList.innerHTML = '<p class="admin-hint">Još nema sačuvanih porudžbina.</p>';
    return;
  }

  orders.forEach((ord) => {
    const row = document.createElement('div');
    row.className = 'admin-item';
    row.style.flexDirection = 'column';
    row.style.alignItems = 'stretch';
    row.innerHTML = `
      <div class="admin-item-info">
        <strong>Porudžbina • ${ord.createdAt}</strong>
        <pre class="order-preview-pre">${ord.message}</pre>
      </div>
    `;
    adminOrdersList.appendChild(row);
  });
}

if (openAdminBtn) {
  openAdminBtn.addEventListener('click', () => {
    if (dropdownMenu) {
      dropdownMenu.classList.remove('open');
    }
    loginError.textContent = '';
    adminPassInput.value = '';
    syncAdminView();
    adminModalOverlay.classList.add('open');
  });
}

if (closeAdminModal) {
  closeAdminModal.addEventListener('click', () => {
    adminModalOverlay.classList.remove('open');
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (adminPassInput.value === ADMIN_PASSCODE) {
      sessionStorage.setItem(AUTH_STORAGE_KEY, '1');
      loginError.textContent = '';
      syncAdminView();
    } else {
      loginError.textContent = 'Pogrešna lozinka.';
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    syncAdminView();
  });
}

adminTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    adminTabs.forEach(t => t.classList.remove('active'));
    adminTabContents.forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

if (addWorkForm) {
  addWorkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('newWorkTitle').value.trim();
    const price = Number(document.getElementById('newWorkPrice').value);
    const img = document.getElementById('newWorkImg').value.trim() || './slike/slika6.jpg';
    const desc = document.getElementById('newWorkDesc').value.trim();

    if (!title || !price || !desc) return;

    const newWork = {
      id: `w_${Date.now()}`,
      cardTitle: title,
      name: title,
      price,
      desc,
      img
    };

    works.push(newWork);
    saveWorks(works);
    addWorkForm.reset();
    document.getElementById('newWorkImg').value = './slike/slika6.jpg';
    renderGallery();
    renderAdminWorks();
  });
}

if (clearOrdersBtn) {
  clearOrdersBtn.addEventListener('click', () => {
    orders = [];
    saveOrders(orders);
    renderAdminOrders();
  });
}

renderGallery();
updatePreview();