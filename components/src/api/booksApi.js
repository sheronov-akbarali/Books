import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "";

const api = axios.create({ baseURL: BASE });

export const booksApi = {
  getBooks:  (params = {}) => api.get("/api/books",  { params }).then((r) => r.data),
  getGenres: ()             => api.get("/api/books/genres").then((r) => r.data),
  getBook:   (id)           => api.get(`/api/books/${id}`).then((r) => r.data),
  createBook:(data)         => api.post("/api/books", data).then((r) => r.data),
  updateBook:(id, data)     => api.put(`/api/books/${id}`, data).then((r) => r.data),
  deleteBook:(id)           => api.delete(`/api/books/${id}`).then((r) => r.data),
};

export const ordersApi = {
  createPaymentIntent: (items) =>
    api.post("/api/orders/create-payment-intent", { items }).then((r) => r.data),
  createOrder: (data) =>
    api.post("/api/orders", data).then((r) => r.data),
  getOrder: (id) =>
    api.get(`/api/orders/${id}`).then((r) => r.data),
};
