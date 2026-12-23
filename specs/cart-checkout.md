# Cart and Checkout Test Plan

## Scope

This plan covers the authenticated cart and checkout flow in ShopEase:

- Adding products to the cart from the Products page
- Viewing, updating, removing, and clearing cart items
- Proceeding from the cart to checkout
- Validating checkout details and payment selection
- Submitting an order and clearing the cart after success
- Empty-cart and API-failure behavior

## Starting Point

Use `tests/seed.spec.js` as the seed test pattern:

- Import `test` and `expect` from `fixtures/test`
- Start each test from `/products`
- Assert the `Products` heading before starting the cart flow
- Reuse `productsPage`, `cartPage`, `checkoutPage`, `cartWithItem`, and `navBar` fixtures where applicable
- Require the setup project to authenticate before UI tests run
- Keep tests independent because cart state is stored in browser `localStorage`

## Test Data

- User: `student@shopease.test` / `Password123`
- Valid checkout: `Ali Khan`, `House 1, Street 2, Rawalpindi`, `03001234567`
- Sample product: `Wireless Mouse`, price `Rs. 1500`
- Empty cart: no items in `localStorage`

## Cart Test Cases

### CC-01: Empty cart state

1. Start with an empty cart and navigate to `/cart`.
2. Verify `Your cart is empty` is visible.
3. Verify the cart table and cart actions are hidden.

### CC-02: Add a product and update the cart badge

1. On `/products`, add `Water Bottle` to the cart.
2. Verify the `Added to cart` status toast is visible and then disappears.
3. Verify the navigation cart count changes to `1`.

### CC-03: Adding the same product twice increments quantity

1. Add `Wireless Mouse` twice.
2. Navigate to `/cart`.
3. Verify only one row is displayed for `Wireless Mouse`.
4. Verify its quantity is `2` and the cart count is `2`.
5. Verify the total is `Rs. 3000`.

### CC-04: Positive quantity updates the line and cart total

1. Add `Wireless Mouse` and open `/cart`.
2. Change the `Quantity` field from `1` to `3` and leave the field.
3. Verify the total is `Rs. 4500`.
4. Navigate away and return to `/cart`.
5. Verify quantity `3` is retained.

### CC-05: Quantity rejects zero and negative values

1. Add `Wireless Mouse` and open `/cart`.
2. Set the quantity to `0`.
3. Set the quantity to `-2`.
4. Verify quantity values cannot produce a zero or negative total.
5. **Known defect:** DEF-02 expects validation, but the current application accepts these values and may show negative totals.

### CC-06: Remove one item

1. Add `Wireless Mouse` and `Water Bottle`.
2. Open `/cart` and remove `Wireless Mouse`.
3. Verify only `Water Bottle` remains.
4. Verify the total and navigation cart count reflect one remaining bottle.

### CC-07: Clear cart and accept the confirmation

1. Add at least one item and open `/cart`.
2. Set a dialog handler to accept the `Remove all items?` confirmation.
3. Click `Clear cart`.
4. Verify `Your cart is empty` is visible.
5. Verify the cart count is `0`.

### CC-08: Cancel cart clearing

1. Add at least one item and open `/cart`.
2. Set a dialog handler to dismiss the confirmation.
3. Click `Clear cart`.
4. Verify the item and total remain unchanged.

### CC-09: Proceed to checkout

1. Add `Wireless Mouse` and open `/cart`.
2. Click `Proceed to checkout`.
3. Verify the URL ends in `/checkout`.
4. Verify the checkout heading and order form are visible.

## Checkout Test Cases

### CO-01: Checkout with Cash on delivery

1. Add `Wireless Mouse` and proceed to `/checkout`.
2. Leave `Cash on delivery` selected.
3. Fill all required details with valid values and accept the terms.
4. Listen for a `POST` request to `/api/orders`.
5. Submit the order.
6. Verify the response status is `201`.
7. Verify a confirmation containing `placed successfully` is visible.
8. Verify the order form is hidden and the navigation cart count is `0`.

### CO-02: Checkout with Card selected

1. Add `Wireless Mouse` and proceed to `/checkout`.
2. Select `Card`, fill valid details, and accept the terms.
3. Submit the order.
4. Verify the request is sent successfully and the same confirmation and cart-clearing behavior occur.

### CO-03: Missing full name

1. Open `/checkout` with one item in the cart.
2. Leave `Full name` empty and fill the remaining required fields.
3. Submit.
4. Verify `Full name is required` is shown in the alert region.

### CO-04: Missing address

1. Open `/checkout` with one item in the cart.
2. Leave `Address` empty and fill the remaining required fields.
3. Submit.
4. Verify `Address is required` is shown.

### CO-05: Missing phone

1. Open `/checkout` with one item in the cart.
2. Leave `Phone` empty and fill the remaining required fields.
3. Submit.
4. Verify `Phone is required` is shown.

### CO-06: Invalid phone format

1. Open `/checkout` with one item in the cart.
2. Enter `abcdef` as the phone number.
3. Fill the remaining required fields and accept the terms.
4. Submit.
5. Verify the checkout rejects the phone format.
6. **Known defect:** DEF-03 expects validation, but the current application places the order.

### CO-07: Terms not accepted

1. Open `/checkout` with one item in the cart.
2. Fill all valid details but leave `I accept the terms` unchecked.
3. Submit.
4. Verify `You must accept the terms` is shown.

### CO-08: Direct checkout with an empty cart

1. Start with an empty cart and navigate directly to `/checkout`.
2. Fill all fields, accept the terms, and submit.
3. Verify `Your cart is empty` is shown.
4. Verify no order creation request is sent.

### CO-09: Order API failure

1. Add an item and open `/checkout`.
2. Fill valid details and accept the terms.
3. Intercept `POST /api/orders` and return a server error response.
4. Submit.
5. Verify `Order failed, please try again` is shown.
6. Verify the order form remains visible.
7. Verify the cart is not cleared.

### CO-10: Verify order request payload

1. Add `Wireless Mouse` and change its quantity to `2`.
2. Complete valid checkout details.
3. Submit and capture `POST /api/orders`.
4. Verify the request includes:
   - `fullName`
   - `address`
   - `phone`
   - `items` containing the cart product and quantity `2`
   - `total` equal to `Rs. 3000` numeric value `3000`

### CO-11: Authentication guard

1. Clear browser storage so no session exists.
2. Navigate directly to `/cart` and `/checkout`.
3. Verify each protected route redirects to `/login`.

## Test Implementation Notes

- Use role-based locators for headings, buttons, and checkboxes.
- Use `CartPage.row(name)` and `CartPage.setQuantity(name, qty)` for cart interactions.
- Use `CheckoutPage.fillDetails(...)`, `CheckoutPage.submit()`, `form-error`, and `confirmation` for checkout assertions.
- Use `page.waitForResponse(...)` or route interception for order API checks.
- Use dialog handlers for cart clearing tests.
- Use a fresh browser context or clear `localStorage` before tests that require an empty cart.
- Existing seeded defects DEF-02 and DEF-03 should be covered as expected-behavior tests and may remain failing until fixed.

## Coverage and Priorities

| Priority | Test areas |
|---|---|
| P0 / Smoke | Add item, view cart, change quantity, complete COD order, complete Card order, cart clears after order |
| P1 | Remove item, clear/cancel clear, required-field validation, terms validation, empty-cart checkout |
| P2 | Duplicate item quantity, direct protected-route access, API failure, exact order payload |

## Recommended Execution

- Run smoke cases with the Chromium project first.
- Run the full cart and checkout plan across Chromium, Firefox, and WebKit.
- The Playwright config runs one worker, so cart state is isolated while avoiding shared-server interference.
