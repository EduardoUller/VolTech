const produtos = {
  gpu: {
    id: 'gpu', marca: 'NVIDIA', nome: 'RTX 4070', preco: 3599, avaliacoes: 128,
    descricao: 'A GeForce RTX 4070 oferece desempenho incrível com a arquitetura NVIDIA Ada Lovelace. Ray tracing de última geração e DLSS 3 para máxima performance em games e aplicativos criativos.',
    img: 'img/prod_gpu.png',
    thumbs: ['img/prod_gpu.png'],
    relacionados: ['pc', 'cpu', 'ssd'],
  },
  pc: {
    id: 'pc', marca: 'LojaPC', nome: 'PC Gamer Pro', preco: 7999, avaliacoes: 64,
    descricao: 'PC Gamer completo com as melhores peças do mercado. Pronto para jogar qualquer jogo em ultra. Montagem profissional com garantia de 12 meses.',
    img: 'img/prod_pc.png',
    thumbs: ['img/prod_pc.png'],
    relacionados: ['gpu', 'cpu', 'case'],
  },
  cpu: {
    id: 'cpu', marca: 'AMD', nome: 'Ryzen 5 7600', preco: 1299, avaliacoes: 95,
    descricao: 'O Ryzen 5 7600 traz a arquitetura Zen 4 para o mercado mainstream. 6 núcleos e 12 threads com clock boost de até 5.1 GHz para gaming e produtividade.',
    img: 'img/prod_cpu.png',
    thumbs: ['img/prod_cpu.png'],
    relacionados: ['gpu', 'pc', 'ssd'],
  },
  ssd: {
    id: 'ssd', marca: 'Kingston', nome: 'SSD NVMe 1TB', preco: 499, avaliacoes: 210,
    descricao: 'SSD NVMe com velocidades de leitura de até 3500 MB/s. Ideal para sistema operacional e jogos. Formato M.2 2280 compatível com PCIe 3.0 e 4.0.',
    img: 'img/prod_ssd.png',
    thumbs: ['img/prod_ssd.png'],
    relacionados: ['pc', 'cpu', 'case'],
  },
  case: {
    id: 'case', marca: 'Cooler Master', nome: 'Gabinete Air X', preco: 399, avaliacoes: 47,
    descricao: 'Gabinete mid-tower com excelente fluxo de ar e design moderno. Painel lateral em vidro temperado, suporte para water cooler e iluminação RGB.',
    img: 'img/prod_case.png',
    thumbs: ['img/prod_case.png'],
    relacionados: ['gpu', 'pc', 'cpu'],
  },
};

function getProdutoId() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id') || 'gpu';
}

function carregarProduto() {
  const id = getProdutoId();
  const prod = produtos[id];
  if (!prod) return;
  document.getElementById('prodMarca').textContent = prod.marca;
  document.getElementById('prodNome').textContent = prod.nome;
  document.getElementById('prodPreco').textContent = prod.preco.toLocaleString('pt-BR');
  document.getElementById('prodAvaliacoes').textContent = `(${prod.avaliacoes} avaliações)`;
  document.getElementById('prodDescricao').textContent = prod.descricao;
  document.getElementById('breadcrumbNome').textContent = prod.nome;
  const parcela = (prod.preco / 12).toFixed(2).replace('.', ',');
  const pixPreco = (prod.preco * 0.95).toFixed(2).replace('.', ',');
  document.getElementById('prodParcelado').textContent = `R$ ${pixPreco} em até 12x de R$ ${parcela} sem juros`;
  document.title = `LojaPC – ${prod.nome}`;
  document.getElementById('imgPrincipal').src = prod.img;
  const t0 = document.getElementById('thumb0');
  if (t0) t0.src = prod.thumbs[0];
  carregarRelacionados(prod.relacionados);
}

function trocarImagem(thumb) {
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('thumb--active'));
  thumb.classList.add('thumb--active');
  document.getElementById('imgPrincipal').src = thumb.querySelector('img').src;
}

let quantidade = 1;
function alterarQtd(delta) {
  quantidade = Math.max(1, quantidade + delta);
  document.getElementById('quantidade').textContent = quantidade;
}

function adicionarCarrinho() {
  const id = getProdutoId();
  const prod = produtos[id];
  if (!prod) return;
  const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
  const existente = carrinho.find(i => i.id === id);
  if (existente) { existente.qtd += quantidade; }
  else { carrinho.push({ id, nome: prod.nome, marca: prod.marca, preco: prod.preco, img: prod.img, qtd: quantidade }); }
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  const btn = document.querySelector('.btn-add-carrinho');
  btn.textContent = '✓ Adicionado!';
  btn.style.borderColor = '#4caf50';
  btn.style.color = '#4caf50';
  setTimeout(() => { btn.innerHTML = '<i class="fa-solid fa-cart-shopping"></i> Adicionar ao carrinho'; btn.style.borderColor = ''; btn.style.color = ''; }, 2000);
  atualizarBadge();
  // Abre o modal lateral do carrinho
  if (typeof openCart === 'function') openCart();
}

function comprarAgora() { adicionarCarrinho(); window.location.href = 'carrinho.html'; }

function atualizarBadge() {
  const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
  const total = carrinho.reduce((acc, i) => acc + i.qtd, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) badge.textContent = total;
}

function trocarAba(btn, abaId) {
  document.querySelectorAll('.aba-btn').forEach(b => b.classList.remove('aba-btn--active'));
  document.querySelectorAll('.aba-conteudo').forEach(c => c.classList.add('hidden'));
  btn.classList.add('aba-btn--active');
  document.getElementById(abaId).classList.remove('hidden');
}

function carregarRelacionados(ids) {
  const grid = document.getElementById('relacionadosGrid');
  if (!grid) return;
  grid.innerHTML = '';
  ids.forEach(id => {
    const p = produtos[id];
    if (!p) return;
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.cursor = 'pointer';
    card.onclick = () => window.location.href = `produto.html?id=${p.id}`;
    card.innerHTML = `<div class="product-card__img"><img src="${p.img}" alt="${p.nome}"/></div><h4>${p.nome}</h4><p class="product-price">R$ ${p.preco.toLocaleString('pt-BR')}</p>`;
    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', function() { carregarProduto(); atualizarBadge(); });
