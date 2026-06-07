import express from "express";
import Book from "../models/Book.js";

const router = express.Router();

// GET /api/books  — list with search, filter, sort, pagination
router.get("/", async (req, res) => {
  try {
    const { search, genre, available, sort, page = 1, limit = 100 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title:  { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
      ];
    }
    if (genre && genre !== "All") query.genre = genre;
    if (available === "true") query.available = true;

    const sortMap = {
      rating:     { rating: -1 },
      price_asc:  { price:  1  },
      price_desc: { price: -1  },
      year:       { year:  -1  },
      popular:    { sold:  -1  },
    };
    const sortOption = sortMap[sort] || { rating: -1 };

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Book.countDocuments(query);
    const books = await Book.find(query).sort(sortOption).skip(skip).limit(Number(limit));

    res.json({ success: true, total, page: Number(page), data: books });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/books/genres
router.get("/genres", async (req, res) => {
  try {
    const genres = await Book.distinct("genre");
    res.json({ success: true, data: ["All", ...genres.sort()] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/books/:id
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.json({ success: true, data: book });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/books
router.post("/", async (req, res) => {
  try {
    const { title, author } = req.body;
    if (!title || !author)
      return res.status(400).json({ success: false, message: "Title and author are required" });
    const book = await Book.create(req.body);
    res.status(201).json({ success: true, data: book });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/books/:id
router.put("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.json({ success: true, data: book });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/books/:id
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.json({ success: true, data: book });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
