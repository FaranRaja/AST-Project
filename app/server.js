// ShopEase demo application (system under test). No external dependencies.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const USER = { email: 'student@shopease.test', password: 'Password123', name: 'Test Student' };
const TOKEN = 'demo-token-123';

const seed = () => [
  { id: 1, name: 'Wireless Mouse', price: 1500, category: 'Electronics' },
  { id: 2, name: 'Mechanical Keyboard', price: 6500, category: 'Electronics' },
  { id: 3, name: 'Notebook Pack', price: 450, category: 'Stationery' },
  { id: 4, name: 'Gel Pen Set', price: 300, category: 'Stationery' },
  { id: 5, name: 'Water Bottle', price: 900, category: 'Accessories' },
  { id: 6, name: 'Laptop Bag', price: 3200, category: 'Accessories' },
];
let products = seed();
let nextId = 7;
let orders = [];

const send = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(body === undefined ? '' : JSON.stringify(body));
};

const readBody = (req) => new Promise((resolve) => {
  let data = '';
  req.on('data', (c) => (data += c));
  req.on('end', () => {
    try { resolve(JSON.parse(data || '{}')); } catch { resolve(null); }
  });
});

const validProduct = (p) =>
  typeof p.name === 'string' && p.name.trim() !== '' && typeof p.price === 'number' && p.price > 0;

async function api(req, res, url) {
  const body = ['POST', 'PUT', 'PATCH'].includes(req.method) ? await readBody(req) : {};
  if (body === null) return send(res, 400, { error: 'Invalid JSON' });

  if (url === '/api/login' && req.method === 'POST') {
    if (body.email === USER.email && body.password === USER.password)
      return send(res, 200, { token: TOKEN, name: USER.name, email: USER.email });
    return send(res, 401, { error: 'Invalid email or password' });
  }
  if (url === '/api/products' && req.method === 'GET') return send(res, 200, products);

  const match = url.match(/^\/api\/products\/(\d+)$/);
  const found = match && products.find((p) => p.id === Number(match[1]));
  if (match && req.method === 'GET') return found ? send(res, 200, found) : send(res, 404, { error: 'Not found' });

  // Everything below needs a valid token
  if (req.headers.authorization !== `Bearer ${TOKEN}`) return send(res, 401, { error: 'Unauthorized' });

  if (url === '/api/products' && req.method === 'POST') {
    if (!validProduct(body)) return send(res, 400, { error: 'name and positive price are required' });
    const product = { id: nextId++, name: body.name, price: body.price, category: body.category || 'General' };
    products.push(product);
    return send(res, 201, product);
  }
  if (match) {
    if (!found) return send(res, 404, { error: 'Not found' });
    if (req.method === 'PUT') {
      if (!validProduct(body)) return send(res, 400, { error: 'name and positive price are required' });
      Object.assign(found, { name: body.name, price: body.price, category: body.category || 'General' });
      return send(res, 200, found);
    }
    if (req.method === 'PATCH') {
      const updated = { ...found, ...body, id: found.id };
      if (!validProduct(updated)) return send(res, 400, { error: 'Invalid data' });
      Object.assign(found, updated);
      return send(res, 200, found);
    }
    if (req.method === 'DELETE') {
      products = products.filter((p) => p.id !== found.id);
      return send(res, 204);
    }
  }
  if (url === '/api/orders' && req.method === 'GET') return send(res, 200, orders);
  if (url === '/api/orders' && req.method === 'POST') {
    if (!body.fullName || !body.address || !body.phone || !(body.items || []).length)
      return send(res, 400, { error: 'Missing order details' });
    const order = { id: 1000 + orders.length + 1, total: body.total, items: body.items.length };
    orders.push(order);
    return send(res, 201, order);
  }
  return send(res, 404, { error: 'Not found' });
}

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url.startsWith('/api/')) return api(req, res, url);
  const pages = { '/': 'login', '/login': 'login', '/products': 'products', '/cart': 'cart',
    '/checkout': 'checkout', '/profile': 'profile' };
  const file = pages[url] ? `${pages[url]}.html` : path.basename(url);
  const full = path.join(__dirname, 'public', file);
  if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
    res.writeHead(404);
    return res.end('Not found');
  }
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  res.writeHead(200, { 'Content-Type': types[path.extname(full)] || 'text/plain' });
  fs.createReadStream(full).pipe(res);
}).listen(PORT, () => console.log(`ShopEase running at http://localhost:${PORT}`));
