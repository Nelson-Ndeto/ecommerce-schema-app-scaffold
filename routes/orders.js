
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET orders (with total)
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM orders ORDER BY order_date DESC LIMIT 100');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create order (simple: order + items)
router.post('/', async (req, res) => {
  // Expect body: { customer_id, items: [{product_id, quantity, price_each}, ...] }
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const { customer_id, items } = req.body;
    const [r] = await conn.query('INSERT INTO orders (customer_id, status, total) VALUES (?, ?, ?)', [customer_id, 'Pending', 0]);
    const orderId = r.insertId;

    let total = 0;
    for (const it of items) {
      await conn.query('INSERT INTO order_items (order_id, product_id, quantity, price_each) VALUES (?, ?, ?, ?)', [orderId, it.product_id, it.quantity, it.price_each]);
      total += (it.quantity * it.price_each);
      // Optionally reduce stock_quantity here
    }

    await conn.query('UPDATE orders SET total = ? WHERE order_id = ?', [total, orderId]);
    await conn.commit();
    res.status(201).json({ order_id: orderId, total });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

module.exports = router;
