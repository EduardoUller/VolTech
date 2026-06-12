/* ================================================
   carrinho.js — Página do carrinho
   - Lê itens do localStorage
   - Renderiza cada item com imagem, nome, preço
   - Controle de quantidade por item
   - Remover item
   - Calcula subtotal e total
================================================ */

// Lê o carrinho do localStorage
function getCarrinho() {
  return JSON.parse(localStorage.getItem('carrinho') || '[]');
}

// Salva o carrinho no localStorage
function salvarCarrinho(carrinho) {
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

// Altera a quantidade de um item
function alterarQtdItem(id, delta) {
  const carrinho = getCarrinho();
  const item = carrinho.find(i => i.id === id);
  if (!item) return;
  item.qtd = Math.max(1, item.qtd + delta);
  salvarCarrinho(carrinho);
  renderizarCarrinho();
}

// Remove um item do carrinho
function removerItem(id) {
  let carrinho = getCarrinho();
  carrinho = carrinho.filter(i => i.id !== id);
  salvarCarrinho(carrinho);
  renderizarCarrinho();
}

// Renderiza todos os itens na tela e atualiza o resumo
function renderizarCarrinho() {
  const carrinho = getCarrinho();
  const container = document.getElementById('carrinhoItens');
  const vazio     = document.getElementById('carrinhoVazio');
  const badge     = document.getElementById('cartBadge');

  // Atualiza título e badge
  const totalItens = carrinho.reduce((acc, i) => acc + i.qtd, 0);
  document.getElementById('carrinhoCount').textContent = `${totalItens} ${totalItens === 1 ? 'item' : 'itens'}`;
  if (badge) badge.textContent = totalItens;

  // Limpa itens existentes (mantém o estado vazio)
  container.querySelectorAll('.cart-item-full').forEach(el => el.remove());

  if (carrinho.length === 0) {
    vazio.style.display = 'flex';
    atualizarResumo(0, 0);
    return;
  }

  vazio.style.display = 'none';

  // Cria um card para cada item
  carrinho.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item-full';
    div.innerHTML = `
      <div class="cart-item-full__img">
        <img src="${item.img}" alt="${item.nome}"/>
      </div>
      <div class="cart-item-full__info">
        <p class="item-marca">${item.marca}</p>
        <p class="item-nome">${item.nome}</p>
        <p class="item-estoque">Em estoque</p>
        <button class="btn-remover" onclick="removerItem('${item.id}')">
          <i class="fa-regular fa-trash-can"></i> Remover
        </button>
      </div>
      <div class="cart-item-full__right">
        <p class="item-preco">R$ ${(item.preco * item.qtd).toLocaleString('pt-BR')},00</p>
        <div class="qtd-ctrl">
          <button onclick="alterarQtdItem('${item.id}', -1)">−</button>
          <span>${item.qtd}</span>
          <button onclick="alterarQtdItem('${item.id}', 1)">+</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });

  // Calcula totais
  const subtotal = carrinho.reduce((acc, i) => acc + (i.preco * i.qtd), 0);
  atualizarResumo(subtotal, totalItens);
}

// Atualiza o bloco de resumo do pedido
function atualizarResumo(subtotal, qtd) {
  document.getElementById('resumoLabel').textContent    = `Subtotal (${qtd} ${qtd === 1 ? 'item' : 'itens'})`;
  document.getElementById('resumoSubtotal').textContent = `R$ ${subtotal.toLocaleString('pt-BR')},00`;
  document.getElementById('resumoTotal').textContent    = `R$ ${subtotal.toLocaleString('pt-BR')},00`;

  // Parcelas
  if (subtotal > 0) {
    const parcela = (subtotal / 12).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('resumoParcelas').textContent = `em até 12x de R$ ${parcela} sem juros`;
  } else {
    document.getElementById('resumoParcelas').textContent = '';
  }
}

// Inicializa ao carregar a página
document.addEventListener('DOMContentLoaded', function () {
  renderizarCarrinho();
});
