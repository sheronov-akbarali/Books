import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Container, Typography, Box, Button,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Chip, IconButton, Tooltip, Alert, Snackbar,
  TextField, InputAdornment, Avatar, TablePagination,
} from "@mui/material";
import AddIcon                   from "@mui/icons-material/Add";
import DeleteIcon                from "@mui/icons-material/Delete";
import EditIcon                  from "@mui/icons-material/Edit";
import SearchIcon                from "@mui/icons-material/Search";
import RefreshIcon               from "@mui/icons-material/Refresh";
import AdminPanelSettingsIcon    from "@mui/icons-material/AdminPanelSettings";
import { useBooks }     from "../hooks/useBooks";
import { booksApi }     from "../api/booksApi";
import AddBookModal     from "../components/AddBookModal";
import ConfirmDialog    from "../components/ConfirmDialog";
import Loader           from "../components/Loader";

export default function AdminPage() {
  const { t } = useTranslation();
  const [addOpen, setAddOpen]     = useState(false);
  const [deleteId, setDeleteId]   = useState(null);
  const [search, setSearch]       = useState("");
  const [snack, setSnack]         = useState({ open: false, message: "", severity: "success" });
  const [page, setPage]           = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(8);

  const { books, loading, error, refetch } = useBooks();

  const filtered = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
  );
  const paged = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleDelete = async () => {
    try {
      await booksApi.deleteBook(deleteId);
      setSnack({ open: true, message: t("book_deleted"), severity: "success" });
      refetch();
    } catch {
      setSnack({ open: true, message: t("error_occurred"), severity: "error" });
    } finally { setDeleteId(null); }
  };

  const stats = [
    { label: t("stat_total"),       value: books.length,                            color: "#6c63ff", bg: "#f4f3ff", emoji: "📚" },
    { label: t("stat_available"),   value: books.filter((b) => b.available).length, color: "#00c48c", bg: "#e6faf5", emoji: "✅" },
    { label: t("stat_unavailable"), value: books.filter((b) => !b.available).length,color: "#ff4d67", bg: "#fff0f3", emoji: "❌" },
    {
      label: t("stat_avg_price"),
      value: books.length
        ? `$${(books.reduce((s, b) => s + b.price, 0) / books.length).toFixed(2)}`
        : "$0",
      color: "#ff9f43", bg: "#fff8ec", emoji: "💰",
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>

      {/* ── Header ── */}
      <Box
        sx={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center", mb: 4, flexWrap: "wrap", gap: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 48, height: 48, borderRadius: 3,
              background: "linear-gradient(135deg,#6c63ff,#3d35cc)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <AdminPanelSettingsIcon sx={{ color: "white", fontSize: 26 }} />
          </Box>
          <Box>
            <Typography variant="h4" fontWeight={800}>{t("admin_title")}</Typography>
            <Typography variant="body2" color="text.secondary">{t("admin_sub")}</Typography>
          </Box>
        </Box>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Tooltip title={t("refresh")}>
            <IconButton
              onClick={refetch}
              sx={{
                bgcolor: "#f4f3ff", color: "primary.main",
                borderRadius: 2.5,
                "&:hover": { bgcolor: "#e8e6ff" },
              }}
            >
              <RefreshIcon />
            </IconButton>
          </Tooltip>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setAddOpen(true)}
            size="large"
            sx={{ borderRadius: 3 }}
          >
            {t("add_book")}
          </Button>
        </Box>
      </Box>

      {/* ── Stats ── */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
          gap: 2.5, mb: 4,
        }}
      >
        {stats.map((s, i) => (
          <Paper
            key={i}
            elevation={0}
            sx={{
              p: 2.5, borderRadius: 4,
              border: `1.5px solid ${s.color}22`,
              bgcolor: s.bg,
              transition: "transform 0.2s",
              "&:hover": { transform: "translateY(-3px)", boxShadow: `0 8px 24px ${s.color}22` },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box
                sx={{
                  width: 44, height: 44, borderRadius: 2.5,
                  bgcolor: s.color + "22",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.4rem",
                }}
              >
                {s.emoji}
              </Box>
              <Box>
                <Typography variant="h5" fontWeight={800} sx={{ color: s.color, lineHeight: 1 }}>
                  {s.value}
                </Typography>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  {s.label}
                </Typography>
              </Box>
            </Box>
          </Paper>
        ))}
      </Box>

      {/* ── Search ── */}
      <Box sx={{ mb: 3 }}>
        <TextField
          placeholder={t("search_placeholder")}
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(0); }}
          size="small"
          sx={{
            width: { xs: "100%", sm: 340 },
            "& .MuiOutlinedInput-root": { borderRadius: 3, bgcolor: "white" },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>{error}</Alert>}

      {/* ── Table ── */}
      {loading ? (
        <Loader message={t("loading_books")} />
      ) : (
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            border: "1.5px solid rgba(108,99,255,0.1)",
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(108,99,255,0.06)",
          }}
        >
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow
                  sx={{
                    background: "linear-gradient(135deg,#6c63ff18,#3d35cc0a)",
                    "& th": { fontWeight: 700, fontSize: 13, letterSpacing: 0.3 },
                  }}
                >
                  <TableCell width={50}>#</TableCell>
                  <TableCell>{t("col_book")}</TableCell>
                  <TableCell>{t("col_author")}</TableCell>
                  <TableCell>{t("col_genre")}</TableCell>
                  <TableCell>{t("col_price")}</TableCell>
                  <TableCell>{t("col_rating")}</TableCell>
                  <TableCell>{t("col_status")}</TableCell>
                  <TableCell align="right">{t("col_actions")}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paged.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 8 }}>
                      <Typography variant="h6" color="text.secondary">{t("no_books")}</Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  paged.map((book, idx) => (
                    <TableRow
                      key={book.id}
                      hover
                      sx={{
                        "&:last-child td": { border: 0 },
                        "&:hover": { bgcolor: "#f8f7ff" },
                      }}
                    >
                      <TableCell>
                        <Typography variant="body2" color="text.secondary" fontWeight={600}>
                          {page * rowsPerPage + idx + 1}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                          <Avatar
                            src={book.cover}
                            variant="rounded"
                            sx={{ width: 40, height: 52, borderRadius: 1.5 }}
                          >📚</Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={700} noWrap sx={{ maxWidth: 170 }}>
                              {book.title}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {book.year} · {book.pages} {t("pages_unit")}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{book.author}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={book.genre}
                          size="small"
                          variant="outlined"
                          sx={{ borderRadius: 1.5, fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography
                          variant="body2" fontWeight={800}
                          sx={{
                            background: "linear-gradient(135deg,#6c63ff,#3d35cc)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }}
                        >
                          ${book.price}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                          <Typography variant="caption" sx={{ fontSize: 14 }}>⭐</Typography>
                          <Typography variant="body2" fontWeight={700}>{book.rating}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={book.available ? t("available") : t("unavailable")}
                          color={book.available ? "success" : "error"}
                          size="small"
                          sx={{ fontWeight: 700, borderRadius: 1.5 }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Box sx={{ display: "flex", gap: 0.5, justifyContent: "flex-end" }}>
                          <Tooltip title={t("edit_soon")}>
                            <span>
                              <IconButton
                                size="small"
                                sx={{ color: "primary.main", "&:hover": { bgcolor: "#f4f3ff" } }}
                                disabled
                              >
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </span>
                          </Tooltip>
                          <Tooltip title={t("delete")}>
                            <IconButton
                              size="small"
                              onClick={() => setDeleteId(book.id)}
                              sx={{
                                color: "error.main",
                                "&:hover": { bgcolor: "#fff0f3" },
                              }}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 8, 10, 25]}
            component="div"
            count={filtered.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(_, np) => setPage(np)}
            onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
            labelRowsPerPage={`${t("rows_per_page")}:`}
          />
        </Paper>
      )}

      <AddBookModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSuccess={() => { setSnack({ open: true, message: t("book_added"), severity: "success" }); refetch(); }}
      />

      <ConfirmDialog
        open={!!deleteId}
        title={t("confirm_delete_title")}
        message={t("confirm_delete_msg")}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          severity={snack.severity}
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
          variant="filled"
          sx={{ borderRadius: 3 }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
