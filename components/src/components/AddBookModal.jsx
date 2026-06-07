import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Grid, FormControlLabel, Switch,
  Typography, Box, IconButton, Alert, CircularProgress, Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon   from "@mui/icons-material/Add";
import axios     from "axios";

const initialForm = {
  title: "", author: "", genre: "",
  year: new Date().getFullYear(),
  pages: "", rating: "", price: "",
  available: true, cover: "", description: "", isbn: "",
};

export default function AddBookModal({ open, onClose, onSuccess }) {
  const { t } = useTranslation();
  const [form, setForm]     = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState("");

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async () => {
    if (!form.title || !form.author) { setError(t("required_error")); return; }
    setLoading(true); setError("");
    try {
      await axios.post("/api/books", {
        ...form,
        year: Number(form.year), pages: Number(form.pages),
        rating: Number(form.rating), price: Number(form.price),
      });
      setForm(initialForm);
      onSuccess();
      onClose();
    } catch {
      setError(t("error_save"));
    } finally { setLoading(false); }
  };

  const handleClose = () => { setForm(initialForm); setError(""); onClose(); };

  const fields = [
    { name: "title",       label: t("field_title"),  xs: 12,        type: "text" },
    { name: "author",      label: t("field_author"), xs: 12,        type: "text" },
    { name: "genre",       label: t("field_genre"),  xs: 6,         type: "text" },
    { name: "year",        label: t("field_year"),   xs: 6,         type: "number" },
    { name: "pages",       label: t("field_pages"),  xs: 6,         type: "number" },
    { name: "rating",      label: t("field_rating"), xs: 6,         type: "number" },
    { name: "price",       label: t("field_price"),  xs: 6,         type: "number" },
    { name: "isbn",        label: t("field_isbn"),   xs: 6,         type: "text" },
    { name: "cover",       label: t("field_cover"),  xs: 12,        type: "text" },
    { name: "description", label: t("field_desc"),   xs: 12,        type: "text", multiline: true, rows: 3 },
  ];

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: 4, overflow: "hidden" } }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          background: "linear-gradient(135deg, #ff9f43 0%, #ff6584 100%)",
          color: "white", pr: 7, py: 2.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Box
            sx={{
              width: 36, height: 36, borderRadius: 2,
              bgcolor: "rgba(255,255,255,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <AddIcon />
          </Box>
          <Typography variant="h6" fontWeight={700}>{t("add_title")}</Typography>
        </Box>
        <IconButton
          onClick={handleClose}
          sx={{
            position: "absolute", top: 10, right: 10,
            color: "rgba(255,255,255,0.8)",
            "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}
        <Grid container spacing={2}>
          {fields.map((f) => (
            <Grid item xs={f.xs} key={f.name}>
              <TextField
                label={f.label}
                name={f.name}
                value={form[f.name]}
                onChange={handleChange}
                fullWidth size="small"
                type={f.type}
                multiline={f.multiline}
                rows={f.rows}
                inputProps={f.name === "rating" ? { min: 0, max: 5, step: 0.1 } : undefined}
                placeholder={f.name === "cover" ? "https://..." : undefined}
              />
            </Grid>
          ))}
          <Grid item xs={12}>
            <Divider />
          </Grid>
          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Switch
                  name="available" checked={form.available}
                  onChange={handleChange} color="success"
                />
              }
              label={t("field_available")}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2.5, bgcolor: "#fafafa" }}>
        <Button onClick={handleClose} variant="outlined" sx={{ borderRadius: 2.5 }}>
          {t("cancel")}
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading}
          startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <AddIcon />}
          sx={{
            background: "linear-gradient(135deg, #ff9f43 0%, #ff6584 100%)",
            borderRadius: 2.5,
            boxShadow: "0 4px 15px rgba(255,101,132,0.4)",
          }}
        >
          {loading ? t("saving") : t("save")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
