import express from "express";
import Stripe from "stripe";
import Order from "../models/Order.js";
import Book  from "../models/Book.js";

const router = express.Router();

// POST /api/orders/create-payment-intent  — Stripe
router.post("/create-payment-intent", async (req, res) => {
  try {
    const { items } = req.body; // [{ bookId, quantity }]
    if (!items || items.length === 0)
      return res.status(400).json({ success: false, message: "Cart is empty" });

    // Calculate total from DB prices (not from client)
    let subtotal = 0;
    const enriched = [];
    for (const item of items) {
      const book = await Book.findById(item.bookId);
      if (!book) continue;
      subtotal += book.price * item.quantity;
      enriched.push({ book: book._id, title: book.title, cover: book.cover, quantity: item.quantity, price: book.price });
    }
    const shipping = 5;
    const total    = +(subtotal + shipping).toFixed(2);

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const paymentIntent = await stripe.paymentIntents.create({
      amount:   Math.round(total * 100), // cents
      currency: "usd",
      metadata: { itemCount: String(enriched.length) },
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      subtotal,
      shipping,
      total,
      enrichedItems: enriched,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/orders  — create order (after payment or COD)
router.post("/", async (req, res) => {
  try {
    const { customer, address, items, paymentMethod, stripePaymentId, subtotal, shipping, total } = req.body;

    // Validate
    if (!customer?.name || !customer?.email || !address?.street || !address?.city)
      return res.status(400).json({ success: false, message: "Customer info and address required" });
    if (!items || items.length === 0)
      return res.status(400).json({ success: false, message: "Order items required" });

    // Decrease stock
    for (const item of items) {
      await Book.findByIdAndUpdate(item.book, {
        $inc: { stock: -item.quantity, sold: item.quantity },
      });
    }

    const order = await Order.create({
      customer, address, items,
      subtotal, shipping, total,
      paymentMethod,
      paymentStatus: paymentMethod === "card" && stripePaymentId ? "paid" : "pending",
      stripePaymentId: stripePaymentId || "",
      status: paymentMethod === "card" && stripePaymentId ? "confirmed" : "pending",
    });

    res.status(201).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/orders/:id  — get single order (for confirmation page)
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("items.book", "title cover");
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/orders  — admin: list all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, total: orders.length, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
