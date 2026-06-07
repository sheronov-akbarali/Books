import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Container, Typography, Grid, TextField, Select, MenuItem,
  FormControl, InputLabel, Box, Chip, Button, InputAdornment,
  Alert, Pagination, ToggleButton, ToggleButtonGroup, Divider, Paper,
} from "@mui/material";
import SearchIcon   from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import GridViewIcon from "@mui/icons-material/GridView";
import ViewListIcon from "@mui/icons-material/ViewList";
import SortIcon     from "@mui/icons-material/Sort";
import TuneIcon     from "@mui/icons-material/Tune";
import BookCard          from "../components/BookCard";
import BookCardSkeleton  from "../components/BookCardSkeleton";
import BookModal         from "../components/BookModal";
import { useBooks, useGenres } from "../hooks/useBooks";

const ITEMS_PER_PAGE = 6;

export default function BooksPage() {
  const { t } = useTranslation();
  const [search, setSearch]           = useState("");
  const [genre, setGenre]             = useState("All");
  const [sort, setSort]               = useState("rating");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [page, setPage]               = useState(1);
  const [view, setView]               = useState("grid");
  const [selectedBook, setSelectedBook] = useState(null);
  const [modalOpen, setModalOpen]     = useState(false);

  const sortOptions = [
    { value: "rating",     label: t("sort_rating")    },
    { value: "price_asc",  label: t("sort_price_asc") },
    { value: "price_desc", label: t("sort_price_desc") },
    { value: "year",       label: t("sort_year")      },
  ];

  const params = {
    ...(search ? { search } : {}),
    ...(genre !== "All" ? { genre } : {}),
    ...(availableOnly ? { available: "true" } : {}),
    sort,
  };

  const { books, loading, error } = useBooks(params);
  const { genres } = useGenres();

  const paginatedBooks = books.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  const totalPages = Math.ceil(books.length / ITEMS_PER_PAGE);

  const handleDetailClick = (book) => { setSelectedBook(book); setModalOpen(true); };
  const handleClearFilters = () => { setSearch(""); setGenre("All"); setSort("rating"); setAvailableOnly(false); setPage(1); };

  const hasActiveFilters = genre !== "All" || search || availableOnly;

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>

      {/* ── Page Header ── */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={800} gutterBottom>
          📚 {t("catalog_title")}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {!loading && `${books.length} ${t("catalog_sub")}`}
        </Typography>
      </Box>

      {/* ── Filter Bar ── */}
      <Paper
        elevation={0}
        sx={{
          p: 3, mb: 4, borderRadius: 4,
          border: "1.5px solid rgba(108,99,255,0.1)",
          bgcolor: "white",
          boxShadow: "0 4px 20px rgba(108,99,255,0.06)",
        }}
      >
        <Grid container spacing={2} alignItems="center">
          {/* Search */}
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder={t("search_placeholder")}
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" fontSize="small" />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  bgcolor: "#f8f7ff",
                },
              }}
            />
          </Grid>

          {/* Genre */}
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>{t("filter_genre")}</InputLabel>
              <Select
                value={genre}
                label={t("filter_genre")}
                onChange={(e) => { setGenre(e.target.value); setPage(1); }}
                startAdornment={<FilterListIcon fontSize="small" sx={{ mr: 0.5, color: "action.active" }} />}
                sx={{ borderRadius: 3, bgcolor: "#f8f7ff" }}
              >
                {genres.map((g) => (
                  <MenuItem key={g} value={g}>{g}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Sort */}
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>{t("filter_sort")}</InputLabel>
              <Select
                value={sort}
                label={t("filter_sort")}
                onChange={(e) => { setSort(e.target.value); setPage(1); }}
                startAdornment={<SortIcon fontSize="small" sx={{ mr: 0.5, color: "action.active" }} />}
                sx={{ borderRadius: 3, bgcolor: "#f8f7ff" }}
              >
                {sortOptions.map((o) => (
                  <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* View toggle */}
          <Grid item xs={12} md={2}>
            <Box sx={{ display: "flex", justifyContent: { md: "flex-end" }, gap: 1 }}>
              <ToggleButtonGroup
                value={view} exclusive
                onChange={(_, v) => v && setView(v)}
                size="small"
                sx={{
                  "& .MuiToggleButton-root": { borderRadius: "8px !important", border: "1.5px solid rgba(108,99,255,0.2)" },
                  "& .Mui-selected": { bgcolor: "#f4f3ff !important", color: "primary.main" },
                }}
              >
                <ToggleButton value="grid"><GridViewIcon fontSize="small" /></ToggleButton>
                <ToggleButton value="list"><ViewListIcon fontSize="small" /></ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Grid>
        </Grid>

        {/* Active filter chips */}
        <Divider sx={{ my: 2 }} />
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center" }}>
          <TuneIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary" fontWeight={600}>
            {t("filter_label")}:
          </Typography>
          <Chip
            label={availableOnly ? t("available_only") : t("all_books")}
            onClick={() => { setAvailableOnly(!availableOnly); setPage(1); }}
            color={availableOnly ? "success" : "default"}
            size="small"
            variant={availableOnly ? "filled" : "outlined"}
            sx={{ borderRadius: 2 }}
          />
          {genre !== "All" && (
            <Chip label={genre} onDelete={() => setGenre("All")} size="small" color="primary" sx={{ borderRadius: 2 }} />
          )}
          {search && (
            <Chip label={`"${search}"`} onDelete={() => setSearch("")} size="small" color="secondary" sx={{ borderRadius: 2 }} />
          )}
          {hasActiveFilters && (
            <Button size="small" onClick={handleClearFilters} color="error" sx={{ borderRadius: 2, py: 0.3 }}>
              {t("clear_filters")}
            </Button>
          )}
        </Box>
      </Paper>

      {/* ── Error ── */}
      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>{error}</Alert>}

      {/* ── Grid ── */}
      <Grid container spacing={3}>
        {loading
          ? [...Array(ITEMS_PER_PAGE)].map((_, i) => (
              <Grid key={i} item xs={12} sm={6} md={view === "list" ? 12 : 4}>
                <BookCardSkeleton />
              </Grid>
            ))
          : paginatedBooks.length > 0
          ? paginatedBooks.map((book) => (
              <Grid key={book.id} item xs={12} sm={6} md={view === "list" ? 12 : 4}>
                <BookCard book={book} onDetailClick={handleDetailClick} />
              </Grid>
            ))
          : (
            <Grid item xs={12}>
              <Paper
                elevation={0}
                sx={{
                  textAlign: "center", py: 10,
                  bgcolor: "white", borderRadius: 4,
                  border: "2px dashed rgba(108,99,255,0.2)",
                }}
              >
                <Typography variant="h2" mb={2}>🔍</Typography>
                <Typography variant="h5" fontWeight={700} gutterBottom>{t("not_found")}</Typography>
                <Typography color="text.secondary" mb={3}>{t("not_found_sub")}</Typography>
                <Button variant="contained" onClick={handleClearFilters} sx={{ borderRadius: 2.5 }}>
                  {t("clear_filters_btn")}
                </Button>
              </Paper>
            </Grid>
          )
        }
      </Grid>

      {/* ── Pagination ── */}
      {!loading && totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, v) => { setPage(v); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            color="primary"
            size="large"
            showFirstButton showLastButton
            sx={{
              "& .MuiPaginationItem-root": { borderRadius: 2, fontWeight: 600 },
              "& .Mui-selected": { background: "linear-gradient(135deg,#6c63ff,#3d35cc) !important" },
            }}
          />
        </Box>
      )}

      {/* Modal */}
      <BookModal book={selectedBook} open={modalOpen} onClose={() => setModalOpen(false)} />
    </Container>
  );
}
