
# E-commerce DB + CRUD App (Final Project)

## How to run (Question 2 - Node.js CRUD)
1. Ensure MySQL is running and `ecommerce_db` is created (use `ecommerce_schema.sql`).
2. Copy `.env.example` to `.env` and set DB credentials.
3. Install dependencies:

4. Start server:

5. API endpoints:
- `GET /api/products` — list products
- `GET /api/products/:id` — get product
- `POST /api/products` — create product
- `PUT /api/products/:id` — update product
- `DELETE /api/products/:id` — delete product
- `GET /api/orders` — list orders
- `POST /api/orders` — create order (body: `{ customer_id, items: [{product_id,quantity,price_each}] }`)


