/* ================================================
   main.js — LojaPC
   1. Carrinho (abrir, fechar, adicionar, remover)
   2. Slider de preço
   3. Tags de marca
   4. Sidebar ativo
   5. Limpar filtros
================================================ */

function openCart() {
  renderCartModal();
  document.getElementById('cartModal').classList.add('active');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartModal').classList.remove('active');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function renderCartModal() {
  const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
  const lista    = document.getElementById('cartItems');
  const empty    = document.getElementById('cartEmpty');
  const totalEl  = document.getElementById('cartTotal');
  if (!lista) return;

  if (carrinho.length === 0) {
    lista.innerHTML = '';
    if (empty) empty.style.display = 'flex';
    if (totalEl) totalEl.textContent = 'R$ 0,00';
    return;
  }

  if (empty) empty.style.display = 'none';

  lista.innerHTML = carrinho.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img src="${item.img}" alt="${item.nome}" onerror="this.style.display='none'"/>
      <div class="cart-item__info">
        <span class="cart-item__name">${item.nome}</span>
        <span class="cart-item__price">R$ ${item.preco.toLocaleString('pt-BR')},00</span>
        <div class="cart-item__controls">
          <button onclick="changeQty('${item.id}', -1)">−</button>
          <span>${item.qtd}</span>
          <button onclick="changeQty('${item.id}', 1)">+</button>
          <button class="cart-item__remove" onclick="removeFromCart('${item.id}')">🗑 Remover</button>
        </div>
      </div>
    </div>
  `).join('');

  const total = carrinho.reduce((acc, i) => acc + i.preco * i.qtd, 0);
  if (totalEl) totalEl.textContent = 'R$ ' + total.toLocaleString('pt-BR') + ',00';
}

function changeQty(id, delta) {
  const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
  const item = carrinho.find(i => i.id === id);
  if (!item) return;
  item.qtd += delta;
  if (item.qtd <= 0) {
    const idx = carrinho.indexOf(item);
    carrinho.splice(idx, 1);
  }
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  atualizarBadgeGlobal();
  renderCartModal();
}

function removeFromCart(id) {
  const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
  const novo = carrinho.filter(i => i.id !== id);
  localStorage.setItem('carrinho', JSON.stringify(novo));
  atualizarBadgeGlobal();
  renderCartModal();
}

// Mapa de id do produto para cada card
const produtoIds = {
  'PC Gamer Pro':  'pc',
  'RTX 4070':      'gpu',
  'Ryzen 5 7600':  'cpu',
  'SSD NVMe 1TB':  'ssd',
  'Gabinete Air X':'case',
};

const produtoImgs = {
  'PC Gamer Pro':  'img/prod_pc.png',
  'RTX 4070':      'img/prod_gpu.png',
  'Ryzen 5 7600':  'img/prod_cpu.png',
  'SSD NVMe 1TB':  'img/prod_ssd.png',
  'Gabinete Air X':'img/prod_case.png',
};

function addToCart(button) {
  const card = button.closest('.product-card');
  const id   = card.dataset.id || produtoIds[card.dataset.name] || card.dataset.name;
  window.location.href = 'produto.html?id=' + id;
}

function initPriceSlider() {
  const slider  = document.getElementById('priceRange');
  const display = document.getElementById('priceVal');
  if (!slider || !display) return;
  function updateSlider(val) {
    const pct = (val / parseInt(slider.max)) * 100;
    display.textContent = 'R$ ' + parseInt(val).toLocaleString('pt-BR');
    slider.style.background = `linear-gradient(to right, var(--red) ${pct}%, #333 ${pct}%)`;
  }
  updateSlider(slider.value);
  slider.addEventListener('input', function () { updateSlider(this.value); });
}

function initBrandTags() {
  document.querySelectorAll('.tag').forEach(function(tag) {
    tag.addEventListener('click', function() { this.classList.toggle('tag--active'); });
  });
}

function initSidebarMenu() {
  const items = document.querySelectorAll('.sidebar__item');
  items.forEach(function(item) {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      items.forEach(i => i.classList.remove('sidebar__item--active'));
      this.classList.add('sidebar__item--active');
    });
  });
}

function initClearFilters() {
  const btn = document.querySelector('.btn-clear');
  if (!btn) return;
  btn.addEventListener('click', function() {
    const slider  = document.getElementById('priceRange');
    const display = document.getElementById('priceVal');
    if (slider && display) {
      slider.value = 0;
      display.textContent = 'R$ 0';
      slider.style.background = 'linear-gradient(to right, var(--red) 0%, #333 0%)';
    }
    document.querySelectorAll('.tag').forEach(t => t.classList.remove('tag--active'));
  });
}

// Atualiza badge ao carregar qualquer página
function atualizarBadgeGlobal() {
  const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
  const total = carrinho.reduce((acc, i) => acc + i.qtd, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) badge.textContent = total;
}

document.addEventListener('DOMContentLoaded', function() {
  initPriceSlider();
  initBrandTags();
  initSidebarMenu();
  initClearFilters();
  atualizarBadgeGlobal();
});

// Efeito spotlight nos cards de produto — acompanha o mouse
document.addEventListener('mousemove', function(e) {
  document.querySelectorAll('.product-card').forEach(card => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', x + 'px');
    card.style.setProperty('--mouse-y', y + 'px');
  });
});
