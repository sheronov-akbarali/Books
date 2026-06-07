import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Container, Grid, Typography, Box, Chip, Button, Rating,
  Divider, Paper, Skeleton, Alert, Breadcrumbs, Link,
} from "@mui/material";
import ArrowBackIcon     from "@mui/icons-material/ArrowBack";
import ShoppingCartIcon  from "@mui/icons-material/ShoppingCart";
import MenuBookIcon      from "@mui/icons-material/MenuBook";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import FingerprintIcon   from "@mui/icons-material/Fingerprint";
import AttachMoneyIcon   from "@mui/icons-material/AttachMoney";
import { booksApi } from "../api/booksApi";

export default function BookDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    setLoading(true);
    booksApi.getBook(id)
      .then((d) => setBook(d.data))
      .catch(() => setError(t("not_found")))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={4}>
            <Skeleton variant="rectangular" height={420} sx={{ borderRadius: 4 }} animation="wave" />
          </Grid>
          <Grid item xs={12} sm={8}>
            <Skeleton variant="text" height={44} width="70%" animation="wave" />
            <Skeleton variant="text" height={30} width="45%" animation="wave" />
            <Skeleton variant="text" height={20} animation="wave" />
            <Skeleton variant="text" height={20} animation="wave" />
            <Skeleton variant="text" height={20} width="80%" animation="wave" />
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (error || !book) {
    return (
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Alert
          severity="error"
          sx={{ borderRadius: 3 }}
          action={
            <Button color="inherit" onClick={() => navigate("/books")}>
              {t("back")}
            </Button>
          }
        >
          {error || t("not_found")}
        </Alert>
      </Container>
    );
  }

  const infoItems = [
    { icon: <CalendarMonthIcon />, label: t("pub_year"),  value: book.year,                       color: "#6c63ff" },
    { icon: <MenuBookIcon />,      label: t("pages"),      value: `${book.pages} ${t("pages_unit")}`, color: "#00c48c" },
    { icon: <AttachMoneyIcon />,   label: t("price"),      value: `$${book.price}`,                color: "#ff9f43" },
    { icon: <FingerprintIcon />,   label: "ISBN",          value: book.isbn || "—",                color: "#ff6584" },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link component="button" underline="hover" color="inherit" onClick={() => navigate("/")}>
          {t("nav_home")}
        </Link>
        <Link component="button" underline="hover" color="inherit" onClick={() => navigate("/books")}>
          {t("nav_books")}
        </Link>
        <Typography color="text.primary" noWrap sx={{ maxWidth: 200 }}>
          {book.title}
        </Typography>
      </Breadcrumbs>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 4, overflow: "hidden",
          border: "1.5px solid rgba(108,99,255,0.1)",
          boxShadow: "0 8px 40px rgba(108,99,255,0.08)",
        }}
      >
        <Grid container>
          {/* Cover side */}
          <Grid
            item xs={12} sm={4}
            sx={{
              background: "linear-gradient(160deg, #f4f3ff 0%, #e8e6ff 100%)",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              p: 5, gap: 2.5,
            }}
          >
            <Box
              component="img"
              src={book.cover}
              alt={book.title}
              onError={(e) => {
                e.target.src = "https://placehold.co/280x380/6c63ff/ffffff?text=📚";
              }}
              sx={{
                width: "100%", maxWidth: 260,
                borderRadius: 3,
                boxShadow: "0 20px 50px rgba(108,99,255,0.28)",
              }}
            />
            <Chip
              label={book.available ? `✅ ${t("available")}` : `❌ ${t("unavailable")}`}
              color={book.available ? "success" : "error"}
              sx={{ fontWeight: 700, borderRadius: 2, fontSize: 14, px: 1 }}
            />
          </Grid>

          {/* Detail side */}
          <Grid item xs={12} sm={8} sx={{ p: { xs: 3, md: 5 } }}>
            <Chip
              label={book.genre}
              size="small"
              sx={{
                bgcolor: "primary.main", color: "white",
                fontWeight: 700, mb: 2, borderRadius: 1.5,
              }}
            />

            <Typography variant="h4" fontWeight={800} gutterBottom sx={{ lineHeight: 1.25 }}>
              {book.title}
            </Typography>
            <Typography variant="h6" color="text.secondary" gutterBottom fontWeight={400}>
              ✍️ {book.author}
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 3 }}>
              <Rating value={book.rating} precision={0.1} readOnly />
              <Typography variant="body1" fontWeight={700}>{book.rating} / 5</Typography>
            </Box>

            <Divider sx={{ mb: 3 }} />

            {/* Info cards */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {infoItems.map((item, i) => (
                <Grid item xs={6} sm={3} key={i}>
                  <Box
                    sx={{
                      textAlign: "center",
                      bgcolor: item.color + "0d",
                      border: `1.5px solid ${item.color}22`,
                      p: 2, borderRadius: 3,
                    }}
                  >
                    <Box sx={{ color: item.color, mb: 0.5, display: "flex", justifyContent: "center" }}>
                      {item.icon}
                    </Box>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                      {item.label}
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>{item.value}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, mb: 4 }}>
              {book.description}
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2.5, flexWrap: "wrap" }}>
              <Typography
                variant="h4" fontWeight={800}
                sx={{
                  background: "linear-gradient(135deg,#6c63ff,#3d35cc)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ${book.price}
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCartIcon />}
                disabled={!book.available}
                sx={{ px: 4, borderRadius: 3 }}
              >
                {book.available ? t("add_to_cart") : t("not_available")}
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/books")}
                sx={{ borderRadius: 3 }}
              >
                {t("back")}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
