import express  from "express";
import cors     from "cors";
import dotenv   from "dotenv";
import mongoose from "mongoose";
import bookRoutes  from "./routes/books.js";
import orderRoutes from "./routes/orders.js";

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

// ── Database connection ───────────────────────────────────
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅  MongoDB Atlas connected"))
  .catch((err) => {
    console.error("❌  MongoDB connection error:", err.message);
    process.exit(1);
  });

// ── Routes ────────────────────────────────────────────────
app.use("/api/books",  bookRoutes);
app.use("/api/orders", orderRoutes);

// ── Health check ──────────────────────────────────────────
app.get("/", (_req, res) => {
  res.json({
    message: "📚 Books API — MongoDB Edition",
    status: "running",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    endpoints: {
      books:  "GET /api/books  |  POST /api/books  |  GET /api/books/:id  |  PUT /api/books/:id  |  DELETE /api/books/:id",
      genres: "GET /api/books/genres",
      orders: "POST /api/orders  |  GET /api/orders/:id",
      payment:"POST /api/orders/create-payment-intent",
    },
  });
});

app.listen(PORT, () =>
  console.log(`🚀  Server running → http://localhost:${PORT}`)
);
