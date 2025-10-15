const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// All order routes require authentication
router.use(authenticateToken);

// Create payment intent
router.post('/create-payment-intent', async (req, res) => {
  try {
    const userId = req.user.id;
    const { shippingAddress } = req.body;

    // Get cart items
    const cartResult = await pool.query(
      `SELECT ci.quantity, p.id, p.name, p.price, p.stock_quantity
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = $1`,
      [userId]
    );

    if (cartResult.rows.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Check stock availability
    for (const item of cartResult.rows) {
      if (item.stock_quantity < item.quantity) {
        return res.status(400).json({ 
          error: `Insufficient stock for ${item.name}` 
        });
      }
    }

    // Calculate total
    const total = cartResult.rows.reduce((sum, item) => {
      return sum + (parseFloat(item.price) * item.quantity);
    }, 0);

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        userId: userId.toString(),
        itemCount: cartResult.rows.length.toString()
      }
    });

    // Create order in pending status
    const orderResult = await pool.query(
      `INSERT INTO orders (user_id, total_amount, status, stripe_payment_intent_id, shipping_address)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [userId, total, 'pending', paymentIntent.id, shippingAddress]
    );

    const orderId = orderResult.rows[0].id;

    // Add order items
    for (const item of cartResult.rows) {
      await pool.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price)
         VALUES ($1, $2, $3, $4)`,
        [orderId, item.id, item.quantity, item.price]
      );
    }

    res.json({
      clientSecret: paymentIntent.client_secret,
      orderId
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    res.status(500).json({ error: 'Server error creating payment intent' });
  }
});

// Confirm order after successful payment
router.post('/:orderId/confirm', async (req, res) => {
  const client = await pool.connect();
  
  try {
    const userId = req.user.id;
    const { orderId } = req.params;

    await client.query('BEGIN');

    // Get order details
    const orderResult = await client.query(
      'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
      [orderId, userId]
    );

    if (orderResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Order not found' });
    }

    const order = orderResult.rows[0];

    // Verify payment with Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(order.stripe_payment_intent_id);

    if (paymentIntent.status !== 'succeeded') {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Payment not completed' });
    }

    // Update order status
    await client.query(
      `UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`,
      ['completed', orderId]
    );

    // Get order items and update stock
    const itemsResult = await client.query(
      'SELECT product_id, quantity FROM order_items WHERE order_id = $1',
      [orderId]
    );

    for (const item of itemsResult.rows) {
      await client.query(
        'UPDATE products SET stock_quantity = stock_quantity - $1 WHERE id = $2',
        [item.quantity, item.product_id]
      );
    }

    // Clear user's cart
    await client.query('DELETE FROM cart_items WHERE user_id = $1', [userId]);

    await client.query('COMMIT');

    res.json({ message: 'Order confirmed successfully', orderId });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error confirming order:', error);
    res.status(500).json({ error: 'Server error confirming order' });
  } finally {
    client.release();
  }
});

// Get order history
router.get('/', async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT o.id, o.total_amount, o.status, o.shipping_address, o.created_at,
              json_agg(json_build_object(
                'id', oi.id,
                'productId', p.id,
                'name', p.name,
                'quantity', oi.quantity,
                'price', oi.price,
                'image_url', p.image_url
              )) as items
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE o.user_id = $1
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [userId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Server error fetching orders' });
  }
});

// Get single order
router.get('/:id', async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const result = await pool.query(
      `SELECT o.id, o.total_amount, o.status, o.shipping_address, o.created_at,
              json_agg(json_build_object(
                'id', oi.id,
                'productId', p.id,
                'name', p.name,
                'quantity', oi.quantity,
                'price', oi.price,
                'image_url', p.image_url
              )) as items
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE o.id = $1 AND o.user_id = $2
       GROUP BY o.id`,
      [id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Server error fetching order' });
  }
});

module.exports = router;

