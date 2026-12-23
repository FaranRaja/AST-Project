const { test, expect } = require('@playwright/test');
const users = require('../../data/users.json');

test.describe.serial('Products REST API', { tag: ['@api', '@regression'] }, () => {
  let headers;
  let id;

  test.beforeAll(async ({ request }) => {
    const res = await request.post('/api/login', { data: users.valid });
    headers = { Authorization: `Bearer ${(await res.json()).token}` };
  });

  // Attaches the real status and body to the HTML report as evidence
  async function record(testInfo, res) {
    const body = res.status() === 204 ? '(no content)' : await res.text();
    console.log(`${testInfo.title} -> ${res.status()} ${body.slice(0, 120)}`);
    await testInfo.attach('response', { body: `Status: ${res.status()}\n${body}`, contentType: 'text/plain' });
  }

  test('API01 GET all products', { tag: '@smoke' }, async ({ request }, testInfo) => {
    const res = await request.get('/api/products');
    await record(testInfo, res);
    expect(res.status()).toBe(200);
    expect((await res.json()).length).toBeGreaterThanOrEqual(6);
  });

  test('API02 POST creates a product', async ({ request }, testInfo) => {
    const res = await request.post('/api/products', { headers, data: { name: 'API Item', price: 100 } });
    await record(testInfo, res);
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body).toMatchObject({ name: 'API Item', price: 100 });
    id = body.id;
  });

  test('API03 PUT replaces the product', async ({ request }, testInfo) => {
    const res = await request.put(`/api/products/${id}`, { headers, data: { name: 'Replaced', price: 200 } });
    await record(testInfo, res);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject({ name: 'Replaced', price: 200 });
  });

  test('API04 PATCH updates one field', async ({ request }, testInfo) => {
    const res = await request.patch(`/api/products/${id}`, { headers, data: { price: 250 } });
    await record(testInfo, res);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject({ name: 'Replaced', price: 250 });
  });

  test('API05 DELETE removes the product', async ({ request }, testInfo) => {
    const res = await request.delete(`/api/products/${id}`, { headers });
    await record(testInfo, res);
    expect(res.status()).toBe(204);
    expect((await request.get(`/api/products/${id}`)).status()).toBe(404);
  });

  test('API06 request without token is rejected', async ({ request }, testInfo) => {
    const res = await request.post('/api/products', { data: { name: 'x', price: 1 } });
    await record(testInfo, res);
    expect(res.status()).toBe(401);
  });

  test('API07 invalid data is rejected', async ({ request }, testInfo) => {
    const res = await request.post('/api/products', { headers, data: { name: '', price: -5 } });
    await record(testInfo, res);
    expect(res.status()).toBe(400);
  });
});
