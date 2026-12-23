const getSession = () => JSON.parse(localStorage.getItem('session') || 'null');
const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');
const saveCart = (cart) => { localStorage.setItem('cart', JSON.stringify(cart)); updateCount(); };
const updateCount = () => {
  const el = document.getElementById('cart-count');
  if (el) el.textContent = getCart().reduce((n, i) => n + i.qty, 0);
};
const authHeaders = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${getSession()?.token}` });

// Protected pages: redirect to login when there is no session
if (document.body.dataset.protected) {
  if (!getSession()) location.replace('/login');
  document.body.insertAdjacentHTML('afterbegin', `
    <nav>
      <button id="menu-toggle" aria-label="Menu">&#9776;</button>
      <div id="links">
        <a href="/products">Products</a>
        <a href="/cart">Cart (<span id="cart-count">0</span>)</a>
        <a href="/profile">Profile</a>
      </div>
      <button id="logout">Logout</button>
    </nav>`);
  document.getElementById('menu-toggle').onclick = () => document.getElementById('links').classList.toggle('open');
  document.getElementById('logout').onclick = () => { localStorage.clear(); location.href = '/login'; };
  updateCount();
}
