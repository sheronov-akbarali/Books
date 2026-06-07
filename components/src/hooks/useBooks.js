import { useState, useEffect, useCallback } from "react";
import { booksApi } from "../api/booksApi";

export function useBooks(params = {}) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await booksApi.getBooks(params);
      setBooks(data.data);
    } catch (err) {
      setError("Kitoblarni yuklashda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  return { books, loading, error, refetch: fetchBooks };
}

export function useGenres() {
  const [genres, setGenres] = useState(["All"]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    booksApi
      .getGenres()
      .then((data) => setGenres(data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return { genres, loading };
}
