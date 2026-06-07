import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    author:      { type: String, required: true, trim: true },
    genre:       { type: String, required: true, default: "Fiction" },
    year:        { type: Number, default: 2024 },
    pages:       { type: Number, default: 0 },
    rating:      { type: Number, default: 0, min: 0, max: 5 },
    price:       { type: Number, required: true, default: 0 },
    available:   { type: Boolean, default: true },
    stock:       { type: Number, default: 10 },
    cover:       { type: String, default: "" },
    description: { type: String, default: "" },
    isbn:        { type: String, default: "" },
    language:    { type: String, default: "English" },
    publisher:   { type: String, default: "" },
    tags:        [{ type: String }],
    sold:        { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Full-text search index
bookSchema.index({ title: "text", author: "text", description: "text" });

export default mongoose.model("Book", bookSchema);
