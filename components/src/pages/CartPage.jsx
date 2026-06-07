import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import {
  Container, Typography, Box, Button, Grid, Paper,
  IconButton, Divider, Chip, Avatar, Tooltip,
} from "@mui/material";
import AddIcon            from "@mui/icons-material/Add";
import RemoveIcon         from "@mui/icons-material/Remove";
import DeleteOutlineIcon  from "@mui/icons-material/DeleteOutline";
import ShoppingCartIcon   from "@mui/icons-material/ShoppingCart";
import ArrowForwardIcon   from "@mui/icons-material/ArrowForward";
import LibraryBooksIcon   from "@mui/icons-material/LibraryBooks";

const SHIPPING = 5;

export default function CartPage() {
  const { t } = useTranslation();
  const { cart, removeItem, increment, decrement, clearCart, subtotal, itemCount } = useCart();
  const navigate = useNavigate();
  const total = subtotal + SHIPPING;

  if (cart.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: "center" }}>
        <Box
          sx={{
            p: 6, borderRadius: 5,
            background: "linear-gradient(160deg, #f4f3ff 0%, #fff 100%)",
            border: "1.5px solid rgba(108,99,255,0.1)",
          }}
        >
          <Typography sx={{ fontSize: "5rem", mb: 2 }}>🛒</Typography>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            {t("cart_empty")}
          </Typography>
          <Typography color="text.secondary" mb={4}>{t("cart_empty_sub")}</Typography>
          <Button
            variant="contained"
            size="large"
            startIcon={<LibraryBooksIcon />}
            onClick={() => navigate("/books")}
            sx={{ borderRadius: 3 }}
          >
            {t("nav_books")}
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4, flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={800}>
            🛒 {t("cart_title")}
          </Typography>
          <Typography color="text.secondary">
            {itemCount} {t("cart_items")}
          </Typography>
        </Box>
        <Button
          variant="outlined"
          color="error"
          size="small"
          startIcon={<DeleteOutlineIcon />}
          onClick={clearCart}
          sx={{ borderRadius: 2.5 }}
        >
          {t("cart_clear")}
        </Button>
      </Box>

      <Grid container spacing={4}>
        {/* Items */}
        <Grid item xs={12} md={8}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 4,
              border: "1.5px solid rgba(108,99,255,0.1)",
              overflow: "hidden",
            }}
          >
            {cart.map((item, idx) => (
              <Box key={item._id}>
                <Box sx={{ display: "flex", gap: 2, p: 2.5, alignItems: "center" }}>
                  {/* Cover */}
                  <Avatar
                    src={item.cover}
                    variant="rounded"
                    sx={{
                      width: 72, height: 96, borderRadius: 2,
                      flexShrink: 0,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                    }}
                    imgProps={{
                      onError: (e) => { e.target.src = "https://placehold.co/72x96/6c63ff/ffffff?text=📚"; },
                    }}
                  >
                    📚
                  </Avatar>

                  {/* Info */}
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography
                      variant="subtitle1"
                      fontWeight={700}
                      noWrap
                      sx={{ maxWidth: { xs: 160, sm: "100%" } }}
                    >
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      ✍️ {item.author}
                    </Typography>
                    <Chip
                      label={item.genre}
                      size="small"
                      sx={{ bgcolor: "#f4f3ff", color: "primary.main", fontWeight: 700, fontSize: 10, borderRadius: 1 }}
                    />
                  </Box>

                  {/* Qty + Price */}
                  <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 1, flexShrink: 0 }}>
                    <Typography
                      variant="h6"
                      fontWeight={800}
                      sx={{
                        background: "linear-gradient(135deg,#6c63ff,#3d35cc)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      ${(item.price * item.quantity).toFixed(2)}
                    </Typography>

                    {/* Quantity controls */}
                    <Box
                      sx={{
                        display: "flex", alignItems: "center", gap: 0.5,
                        bgcolor: "#f4f3ff", borderRadius: 2, p: 0.3,
                      }}
                    >
                      <IconButton size="small" onClick={() => decrement(item._id)}
                        sx={{ width: 28, height: 28, "&:hover": { bgcolor: "#e8e6ff" } }}>
                        <RemoveIcon sx={{ fontSize: 14 }} />
                      </IconButton>
                      <Typography variant="body2" fontWeight={700} sx={{ minWidth: 24, textAlign: "center" }}>
                        {item.quantity}
                      </Typography>
                      <IconButton size="small" onClick={() => increment(item._id)}
                        sx={{ width: 28, height: 28, "&:hover": { bgcolor: "#e8e6ff" } }}>
                        <AddIcon sx={{ fontSize: 14 }} />
                      </IconButton>
                    </Box>

                    <Tooltip title={t("delete")}>
                      <IconButton
                        size="small"
                        onClick={() => removeItem(item._id)}
                        sx={{ color: "#ff4d67", "&:hover": { bgcolor: "#fff0f3" } }}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
                {idx < cart.length - 1 && <Divider />}
              </Box>
            ))}
          </Paper>
        </Grid>

        {/* Summary */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 4, p: 3,
              border: "1.5px solid rgba(108,99,255,0.1)",
              position: "sticky", top: 80,
            }}
          >
            <Typography variant="h6" fontWeight={800} mb={3}>
              📋 {t("cart_summary")}
            </Typography>

            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
              <Typography color="text.secondary">{t("subtotal")}</Typography>
              <Typography fontWeight={600}>${subtotal.toFixed(2)}</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
              <Typography color="text.secondary">{t("shipping")}</Typography>
              <Typography fontWeight={600}>${SHIPPING.toFixed(2)}</Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
              <Typography variant="h6" fontWeight={800}>{t("total")}</Typography>
              <Typography
                variant="h6" fontWeight={800}
                sx={{
                  background: "linear-gradient(135deg,#6c63ff,#3d35cc)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ${total.toFixed(2)}
              </Typography>
            </Box>

            <Button
              variant="contained"
              fullWidth
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate("/checkout")}
              sx={{
                borderRadius: 3, py: 1.5, fontWeight: 700,
                background: "linear-gradient(135deg,#6c63ff,#3d35cc)",
                boxShadow: "0 8px 24px rgba(108,99,255,0.35)",
                "&:hover": { transform: "translateY(-2px)", boxShadow: "0 12px 30px rgba(108,99,255,0.45)" },
                transition: "all 0.2s",
              }}
            >
              {t("proceed_checkout")}
            </Button>

            <Button
              variant="text"
              fullWidth
              onClick={() => navigate("/books")}
              sx={{ mt: 1.5, color: "text.secondary", borderRadius: 2.5 }}
            >
              ← {t("continue_shopping")}
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
