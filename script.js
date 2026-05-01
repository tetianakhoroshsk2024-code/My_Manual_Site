// Масив для зберігання товарів у кошику
let cart = [];
let total = 0;

function addToCart(name, price) {
  // Додаємо товар до масиву
  cart.push({ name, price });
  total += price;

  // Оновлюємо список у кошику
  const cartList = document.getElementById('cart-list');
  const totalEl = document.getElementById('total');

  // Очищуємо "Кошик порожній" при першому додаванні
  if (cart.length === 1) {
    cartList.innerHTML = '';
  }

  // Створюємо новий рядок
  const li = document.createElement('li');
  li.textContent = `${name} — ${price} грн`;
  cartList.appendChild(li);

  // Оновлюємо суму
  totalEl.textContent = total;
}

function clearCart() {
  // Скидаємо все
  cart = [];
  total = 0;

  const cartList = document.getElementById('cart-list');
  const totalEl = document.getElementById('total');

  cartList.innerHTML = '<li class="empty">Кошик порожній</li>';
  totalEl.textContent = 0;
}