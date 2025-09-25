
# E-commerce DB + CRUD App (Final Project)

## Chosen option
(Describe whether you submit Question 1 or Question 2. If Question 2, include DB schema file.)

## How to run (Question 1 - SQL)
1. Import `ecommerce_schema.sql` into your MySQL server:

2. The database `ecommerce_db` and tables will be created along with sample data.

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

## Submission
- Commit and push all files.
- Submit your GitHub repo link before **Wednesday, 25th September 2025**.

