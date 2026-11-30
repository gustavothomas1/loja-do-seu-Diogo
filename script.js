const searchInput = document.getElementById('search-input');
const clearSearch = document.getElementById('clear-search');
const productCards = [...document.querySelectorAll('.product-card')];
const productCount = document.getElementById('product-count');
const emptyMessage = document.getElementById('empty-message');
const cartStatus = document.getElementById('cart-status');
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

function filterProducts() {
  const term = searchInput.value.trim().toLocaleLowerCase('pt-BR');
  let visible = 0;

  productCards.forEach((card) => {
    const name = card.dataset.name.toLocaleLowerCase('pt-BR');
    const matches = name.includes(term);
    card.hidden = !matches;
    if (matches) visible++;
  });

  productCount.textContent = `${visible} ${visible === 1 ? 'produto' : 'produtos'}`;
  emptyMessage.hidden = visible !== 0;
}

searchInput.addEventListener('input', filterProducts);
clearSearch.addEventListener('click', () => {
  searchInput.value = '';
  filterProducts();
  searchInput.focus();
});

let cartItems = 0;
let cartTotal = 0;
document.querySelectorAll('.buy-button[data-product]').forEach((button) => {
  button.addEventListener('click', () => {
    const price = Number(button.dataset.price);
    cartItems++;
    cartTotal += price;
    cartStatus.textContent = `${cartItems} ${cartItems === 1 ? 'item' : 'itens'} na sacola • Total: ${cartTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`;
    button.textContent = 'Adicionado ✓';
    window.setTimeout(() => { button.textContent = 'Comprar'; }, 1200);
  });
});

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  });
});

document.getElementById('login-form').addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('form-message').textContent =
    'Demonstração: o login ainda não está conectado a um sistema de contas.';
});
