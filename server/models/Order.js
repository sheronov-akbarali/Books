import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  book:     { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  title:    { type: String },
  cover:    { type: String },
  quantity: { type: Number, required: true, min: 1 },
  price:    { type: Number, required: true },
});

const orderSchema = new mongoose.Schema(
  {
    // Customer info (no auth needed — guest checkout)
    customer: {
      name:    { type: String, required: true },
      email:   { type: String, required: true },
      phone:   { type: String, default: "" },
    },
    // Delivery address
    address: {
      street:  { type: String, required: true },
      city:    { type: String, required: true },
      country: { type: String, default: "Uzbekistan" },
      zip:     { type: String, default: "" },
    },
    items:       [orderItemSchema],
    subtotal:    { type: Number, required: true },
    shipping:    { type: Number, default: 5 },
    total:       { type: Number, required: true },
    // Payment
    paymentMethod:  { type: String, enum: ["card", "cash"], default: "card" },
    paymentStatus:  { type: String, enum: ["pending", "paid", "failed"], default: "pending" },
    stripePaymentId:{ type: String, default: "" },
    stripeClientSecret: { type: String, default: "" },
    // Order status
    status: {
      type: String,
      enum: ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    orderNumber: { type: String, unique: true },
  },
  { timestamps: true }
);

// Auto-generate order number before save
orderSchema.pre("save", async function (next) {
  if (!this.orderNumber) {
    const count = await mongoose.model("Order").countDocuments();
    this.orderNumber = `BK-${String(count + 1).padStart(5, "0")}`;
  }
  next();
});

export default mongoose.model("Order", orderSchema);
