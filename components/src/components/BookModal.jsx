import { useTranslation } from "react-i18next";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Typography, Box, Chip, Rating, Divider, Grid, IconButton, Tooltip,
} from "@mui/material";
import CloseIcon         from "@mui/icons-material/Close";
import MenuBookIcon      from "@mui/icons-material/MenuBook";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AutoStoriesIcon   from "@mui/icons-material/AutoStories";
import AttachMoneyIcon   from "@mui/icons-material/AttachMoney";
import ShoppingCartIcon  from "@mui/icons-material/ShoppingCart";
import FingerprintIcon   from "@mui/icons-material/Fingerprint";

export default function BookModal({ book, open, onClose }) {
  const { t } = useTranslation();
  if (!book) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(108,99,255,0.22)",
        },
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          background: "linear-gradient(135deg, #6c63ff 0%, #3d35cc 100%)",
          color: "white",
          py: 2.5, pr: 7,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Box
            sx={{
              width: 36, height: 36, borderRadius: 2,
              bgcolor: "rgba(255,255,255,0.15)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <AutoStoriesIcon sx={{ fontSize: 20 }} />
          </Box>
          <Typography variant="h6" fontWeight={700}>{t("about_book")}</Typography>
        </Box>
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute", top: 10, right: 10,
            color: "rgba(255,255,255,0.8)",
            "&:hover": { bgcolor: "rgba(255,255,255,0.15)", color: "white" },
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 0 }}>
        <Grid container>
          {/* ── Cover ── */}
          <Grid
            item xs={12} sm={4}
            sx={{
              background: "linear-gradient(160deg, #f4f3ff 0%, #e8e6ff 100%)",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              p: 4, gap: 2,
            }}
          >
            <Box
              component="img"
              src={book.cover}
              alt={book.title}
              onError={(e) => {
                e.target.src = "https://placehold.co/220x300/6c63ff/ffffff?text=📚";
              }}
              sx={{
                width: "100%", maxWidth: 200,
                borderRadius: 3,
                boxShadow: "0 16px 40px rgba(108,99,255,0.25)",
              }}
            />
            <Chip
              label={book.available ? `✅ ${t("available")}` : `❌ ${t("unavailable")}`}
              color={book.available ? "success" : "error"}
              sx={{ fontWeight: 700, borderRadius: 2 }}
            />
          </Grid>

          {/* ── Details ── */}
          <Grid item xs={12} sm={8} sx={{ p: { xs: 3, md: 4 } }}>
            <Chip
              label={book.genre}
              size="small"
              sx={{
                bgcolor: "primary.main", color: "white",
                fontWeight: 700, mb: 1.5, borderRadius: 1.5,
              }}
            />

            <Typography variant="h5" fontWeight={800} gutterBottom sx={{ lineHeight: 1.3 }}>
              {book.title}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              ✍️ {book.author}
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2.5 }}>
              <Rating value={book.rating} precision={0.1} readOnly size="small" />
              <Typography variant="body2" fontWeight={700} color="text.secondary">
                {book.rating} / 5
              </Typography>
            </Box>

            <Divider sx={{ mb: 2.5 }} />

            <Grid container spacing={2} sx={{ mb: 2.5 }}>
              {[
                { icon: <CalendarMonthIcon />, label: t("pub_year"),  value: book.year, color: "#6c63ff" },
                { icon: <MenuBookIcon />,      label: t("pages"),      value: `${book.pages} ${t("pages_unit")}`, color: "#00c48c" },
                { icon: <AttachMoneyIcon />,   label: t("price"),      value: `$${book.price}`, color: "#ff9f43" },
                { icon: <FingerprintIcon />,   label: "ISBN",          value: book.isbn || "—", color: "#ff6584" },
              ].map((item, i) => (
                <Grid item xs={6} key={i}>
                  <Box
                    sx={{
                      display: "flex", alignItems: "center", gap: 1.2,
                      bgcolor: item.color + "0f",
                      p: 1.5, borderRadius: 2.5,
                      border: `1px solid ${item.color}22`,
                    }}
                  >
                    <Box sx={{ color: item.color, display: "flex" }}>{item.icon}</Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                        {item.label}
                      </Typography>
                      <Typography variant="body2" fontWeight={700}>{item.value}</Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Divider sx={{ mb: 2 }} />

            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
              {book.description}
            </Typography>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2.5, bgcolor: "#fafafa", borderTop: "1px solid #f0f0f0" }}>
        <Button onClick={onClose} variant="outlined" sx={{ borderRadius: 2.5 }}>
          {t("close")}
        </Button>
        <Tooltip title={book.available ? "" : t("not_available")}>
          <span>
            <Button
              variant="contained"
              startIcon={<ShoppingCartIcon />}
              disabled={!book.available}
              sx={{ borderRadius: 2.5 }}
            >
              {t("buy_for")} — ${book.price}
            </Button>
          </span>
        </Tooltip>
      </DialogActions>
    </Dialog>
  );
}
