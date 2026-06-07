import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Container, Typography, Box, Button, Paper, Divider,
  Grid, Chip, CircularProgress,
} from "@mui/material";
import CheckCircleIcon   from "@mui/icons-material/CheckCircle";
import HomeIcon          from "@mui/icons-material/Home";
import LibraryBooksIcon  from "@mui/icons-material/LibraryBooks";
import { ordersApi } from "../api/booksApi";

export default function OrderSuccessPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ordersApi.getOrder(id)
      .then((d) => setOrder(d.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", pt: 12 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      {/* Success header */}
      <Box
        sx={{
          textAlign: "center", mb: 5,
          p: 5, borderRadius: 5,
          background: "linear-gradient(135deg,#e6faf5 0%,#f4f3ff 100%)",
          border: "1.5px solid rgba(0,196,140,0.2)",
        }}
      >
        <CheckCircleIcon sx={{ fontSize: 72, color: "#00c48c", mb: 2 }} />
        <Typography variant="h4" fontWeight={800} gutterBottom>
          {t("order_success_title")} 🎉
        </Typography>
        <Typography color="text.secondary" variant="h6" fontWeight={400}>
          {t("order_success_sub")}
        </Typography>
        {order && (
          <Chip
            label={`${t("order_number")}: ${order.orderNumber}`}
            sx={{
              mt: 2, fontWeight: 700, fontSize: 14,
              bgcolor: "white", border: "1.5px solid rgba(108,99,255,0.3)",
              color: "primary.main",
            }}
          />
        )}
      </Box>

      {order && (
        <Paper
          elevation={0}
          sx={{ borderRadius: 4, p: 4, border: "1.5px solid rgba(108,99,255,0.1)" }}
        >
          <Grid container spacing={3} mb={3}>
            {/* Customer info */}
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ letterSpacing: 1 }}>
                👤 {t("checkout_delivery").toUpperCase()}
              </Typography>
              <Box sx={{ mt: 1, p: 2, bgcolor: "#f8f7ff", borderRadius: 2 }}>
                <Typography variant="body2" fontWeight={700}>{order.customer.name}</Typography>
                <Typography variant="body2" color="text.secondary">{order.customer.email}</Typography>
                <Typography variant="body2" color="text.secondary" mt={0.5}>
                  {order.address.street}, {order.address.city}, {order.address.country}
                </Typography>
              </Box>
            </Grid>

            {/* Payment info */}
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ letterSpacing: 1 }}>
                💳 {t("checkout_payment").toUpperCase()}
              </Typography>
              <Box sx={{ mt: 1, p: 2, bgcolor: "#f8f7ff", borderRadius: 2 }}>
                <Box sx={{ display: "flex", gap: 1, alignItems: "center", mb: 1 }}>
                  <Typography variant="body2" fontWeight={700} textTransform="capitalize">
                    {order.paymentMethod}
                  </Typography>
                  <Chip
                    label={order.paymentStatus}
                    size="small"
                    color={order.paymentStatus === "paid" ? "success" : "warning"}
                    sx={{ fontWeight: 700, borderRadius: 1.5 }}
                  />
                </Box>
                <Chip
                  label={order.status}
                  size="small"
                  color="primary"
                  sx={{ fontWeight: 700, borderRadius: 1.5 }}
                />
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ mb: 3 }} />

          {/* Items */}
          <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ letterSpacing: 1 }}>
            📚 {t("cart_items").toUpperCase()}
          </Typography>
          <Box sx={{ mt: 1.5, mb: 3 }}>
            {order.items.map((item, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex", gap: 2, alignItems: "center",
                  py: 1.5, borderBottom: i < order.items.length - 1 ? "1px solid #f0f0f0" : "none",
                }}
              >
                <Box
                  component="img"
                  src={item.cover}
                  alt={item.title}
                  onError={(e) => { e.target.src = "https://placehold.co/44x58/6c63ff/fff?text=📚"; }}
                  sx={{ width: 44, height: 58, borderRadius: 1.5, objectFit: "cover", flexShrink: 0 }}
                />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" fontWeight={700}>{item.title}</Typography>
                  <Typography variant="caption" color="text.secondary">× {item.quantity}</Typography>
                </Box>
                <Typography variant="body2" fontWeight={700}>
                  ${(item.price * item.quantity).toFixed(2)}
                </Typography>
              </Box>
            ))}
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* Totals */}
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography color="text.secondary">{t("subtotal")}</Typography>
            <Typography fontWeight={600}>${order.subtotal?.toFixed(2)}</Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography color="text.secondary">{t("shipping")}</Typography>
            <Typography fontWeight={600}>${order.shipping?.toFixed(2)}</Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6" fontWeight={800}>{t("total")}</Typography>
            <Typography
              variant="h6" fontWeight={800}
              sx={{
                background: "linear-gradient(135deg,#6c63ff,#3d35cc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              ${order.total?.toFixed(2)}
            </Typography>
          </Box>
        </Paper>
      )}

      {/* Actions */}
      <Box sx={{ display: "flex", gap: 2, mt: 4, flexWrap: "wrap" }}>
        <Button
          variant="contained"
          size="large"
          startIcon={<LibraryBooksIcon />}
          onClick={() => navigate("/books")}
          sx={{ borderRadius: 3, flexGrow: 1 }}
        >
          {t("continue_shopping")}
        </Button>
        <Button
          variant="outlined"
          size="large"
          startIcon={<HomeIcon />}
          onClick={() => navigate("/")}
          sx={{ borderRadius: 3 }}
        >
          {t("go_home")}
        </Button>
      </Box>
    </Container>
  );
}
