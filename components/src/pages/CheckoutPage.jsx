import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import {
  Container, Grid, Typography, Box, Paper, TextField,
  Button, Divider, Chip, RadioGroup, FormControlLabel,
  Radio, CircularProgress, Alert, Stepper, Step, StepLabel,
} from "@mui/material";
import CreditCardIcon      from "@mui/icons-material/CreditCard";
import LocalShippingIcon   from "@mui/icons-material/LocalShipping";
import PaymentIcon         from "@mui/icons-material/Payment";
import MoneyIcon           from "@mui/icons-material/Money";
import LockIcon            from "@mui/icons-material/Lock";
import { ordersApi } from "../api/booksApi";

const SHIPPING = 5;
const STEPS = ["Delivery", "Payment", "Review"];

const initCustomer = { name: "", email: "", phone: "" };
const initAddress  = { street: "", city: "", country: "Uzbekistan", zip: "" };

export default function CheckoutPage() {
  const { t } = useTranslation();
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [step, setStep]             = useState(0);
  const [customer, setCustomer]     = useState(initCustomer);
  const [address, setAddress]       = useState(initAddress);
  const [payMethod, setPayMethod]   = useState("card");
  // Mock card fields (Stripe integration stub)
  const [card, setCard]             = useState({ number: "", expiry: "", cvv: "" });
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState("");

  const total = subtotal + SHIPPING;

  // ── helpers ──────────────────────────────────────────────
  const updateField = (setter) => (e) =>
    setter((p) => ({ ...p, [e.target.name]: e.target.value }));

  const validateStep1 = () => {
    if (!customer.name || !customer.email || !address.street || !address.city) {
      setError(t("checkout_fill_required"));
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
      setError(t("checkout_invalid_email"));
      return false;
    }
    setError("");
    return true;
  };

  const validateStep2 = () => {
    if (payMethod === "card") {
      const num = card.number.replace(/\s/g, "");
      if (num.length < 13 || !card.expiry || !card.cvv) {
        setError(t("checkout_fill_card"));
        return false;
      }
    }
    setError("");
    return true;
  };

  const handleNext = () => {
    if (step === 0 && !validateStep1()) return;
    if (step === 1 && !validateStep2()) return;
    setStep((s) => s + 1);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError("");
    try {
      const items = cart.map((i) => ({
        book: i._id, title: i.title, cover: i.cover,
        quantity: i.quantity, price: i.price,
      }));

      const res = await ordersApi.createOrder({
        customer, address, items,
        paymentMethod: payMethod,
        stripePaymentId: payMethod === "card" ? "mock_" + Date.now() : "",
        subtotal, shipping: SHIPPING, total,
      });

      clearCart();
      navigate(`/order-success/${res.data._id}`);
    } catch (err) {
      setError(err?.response?.data?.message || t("order_error"));
    } finally {
      setLoading(false);
    }
  };

  // ── redirect if cart empty ────────────────────────────────
  if (cart.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Typography variant="h4" fontWeight={800} mb={1}>
        🔒 {t("checkout_title")}
      </Typography>
      <Typography color="text.secondary" mb={4}>{t("checkout_sub")}</Typography>

      {/* Stepper */}
      <Stepper activeStep={step} sx={{ mb: 5 }}>
        {STEPS.map((label) => (
          <Step key={label}>
            <StepLabel
              sx={{
                "& .MuiStepLabel-label": { fontWeight: 600 },
                "& .MuiStepIcon-root.Mui-active": { color: "#6c63ff" },
                "& .MuiStepIcon-root.Mui-completed": { color: "#00c48c" },
              }}
            >
              {label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>

      <Grid container spacing={4}>
        {/* ── Left panel ── */}
        <Grid item xs={12} md={7}>

          {/* STEP 0: Delivery info */}
          {step === 0 && (
            <Paper
              elevation={0}
              sx={{ p: 4, borderRadius: 4, border: "1.5px solid rgba(108,99,255,0.1)" }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                <Box sx={{ width: 36, height: 36, borderRadius: 2, bgcolor: "#f4f3ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <LocalShippingIcon color="primary" fontSize="small" />
                </Box>
                <Typography variant="h6" fontWeight={700}>{t("checkout_delivery")}</Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12}><TextField label={t("checkout_name")} name="name" value={customer.name} onChange={updateField(setCustomer)} fullWidth size="small" required /></Grid>
                <Grid item xs={12} sm={6}><TextField label={t("checkout_email")} name="email" value={customer.email} onChange={updateField(setCustomer)} fullWidth size="small" required /></Grid>
                <Grid item xs={12} sm={6}><TextField label={t("checkout_phone")} name="phone" value={customer.phone} onChange={updateField(setCustomer)} fullWidth size="small" /></Grid>
                <Grid item xs={12}>
                  <Divider sx={{ my: 1 }}>
                    <Chip label={t("checkout_address")} size="small" />
                  </Divider>
                </Grid>
                <Grid item xs={12}><TextField label={t("checkout_street")} name="street" value={address.street} onChange={updateField(setAddress)} fullWidth size="small" required /></Grid>
                <Grid item xs={12} sm={6}><TextField label={t("checkout_city")} name="city" value={address.city} onChange={updateField(setAddress)} fullWidth size="small" required /></Grid>
                <Grid item xs={12} sm={6}><TextField label={t("checkout_country")} name="country" value={address.country} onChange={updateField(setAddress)} fullWidth size="small" /></Grid>
                <Grid item xs={12} sm={6}><TextField label={t("checkout_zip")} name="zip" value={address.zip} onChange={updateField(setAddress)} fullWidth size="small" /></Grid>
              </Grid>
            </Paper>
          )}

          {/* STEP 1: Payment */}
          {step === 1 && (
            <Paper
              elevation={0}
              sx={{ p: 4, borderRadius: 4, border: "1.5px solid rgba(108,99,255,0.1)" }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                <Box sx={{ width: 36, height: 36, borderRadius: 2, bgcolor: "#f4f3ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <PaymentIcon color="primary" fontSize="small" />
                </Box>
                <Typography variant="h6" fontWeight={700}>{t("checkout_payment")}</Typography>
              </Box>

              <RadioGroup
                value={payMethod}
                onChange={(e) => setPayMethod(e.target.value)}
                sx={{ mb: 3, gap: 1 }}
              >
                {/* Card option */}
                <Paper
                  elevation={0}
                  sx={{
                    p: 2, borderRadius: 3, cursor: "pointer",
                    border: `2px solid ${payMethod === "card" ? "#6c63ff" : "rgba(0,0,0,0.1)"}`,
                    bgcolor: payMethod === "card" ? "#f8f7ff" : "white",
                    transition: "all 0.2s",
                  }}
                  onClick={() => setPayMethod("card")}
                >
                  <FormControlLabel
                    value="card"
                    control={<Radio sx={{ "&.Mui-checked": { color: "#6c63ff" } }} />}
                    label={
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <CreditCardIcon color="primary" />
                        <Typography fontWeight={600}>{t("pay_card")}</Typography>
                        <Box sx={{ display: "flex", gap: 0.5, ml: "auto" }}>
                          {["VISA", "MC", "AMEX"].map((b) => (
                            <Chip key={b} label={b} size="small" sx={{ fontSize: 9, fontWeight: 700, bgcolor: "#e8e6ff", color: "#6c63ff" }} />
                          ))}
                        </Box>
                      </Box>
                    }
                    sx={{ m: 0, width: "100%" }}
                  />
                </Paper>

                {/* Cash option */}
                <Paper
                  elevation={0}
                  sx={{
                    p: 2, borderRadius: 3, cursor: "pointer",
                    border: `2px solid ${payMethod === "cash" ? "#00c48c" : "rgba(0,0,0,0.1)"}`,
                    bgcolor: payMethod === "cash" ? "#e6faf5" : "white",
                    transition: "all 0.2s",
                  }}
                  onClick={() => setPayMethod("cash")}
                >
                  <FormControlLabel
                    value="cash"
                    control={<Radio sx={{ "&.Mui-checked": { color: "#00c48c" } }} />}
                    label={
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <MoneyIcon sx={{ color: "#00c48c" }} />
                        <Typography fontWeight={600}>{t("pay_cash")}</Typography>
                        <Chip label={t("pay_on_delivery")} size="small" sx={{ fontSize: 9, fontWeight: 700, bgcolor: "#e6faf5", color: "#00c48c", ml: "auto" }} />
                      </Box>
                    }
                    sx={{ m: 0, width: "100%" }}
                  />
                </Paper>
              </RadioGroup>

              {/* Card fields (shown only for card payment) */}
              {payMethod === "card" && (
                <Box
                  sx={{
                    p: 2.5, borderRadius: 3,
                    bgcolor: "#f8f7ff",
                    border: "1.5px solid rgba(108,99,255,0.15)",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                    <LockIcon sx={{ fontSize: 16, color: "#00c48c" }} />
                    <Typography variant="caption" color="text.secondary" fontWeight={600}>
                      {t("secure_payment")}
                    </Typography>
                  </Box>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        label={t("card_number")}
                        value={card.number}
                        onChange={(e) => {
                          const v = e.target.value.replace(/\D/g, "").slice(0, 16);
                          const formatted = v.replace(/(.{4})/g, "$1 ").trim();
                          setCard((p) => ({ ...p, number: formatted }));
                        }}
                        placeholder="1234 5678 9012 3456"
                        fullWidth size="small"
                        inputProps={{ maxLength: 19 }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        label={t("card_expiry")}
                        value={card.expiry}
                        onChange={(e) => {
                          let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                          if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
                          setCard((p) => ({ ...p, expiry: v }));
                        }}
                        placeholder="MM/YY"
                        fullWidth size="small"
                        inputProps={{ maxLength: 5 }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        label="CVV"
                        value={card.cvv}
                        onChange={(e) => {
                          const v = e.target.value.replace(/\D/g, "").slice(0, 4);
                          setCard((p) => ({ ...p, cvv: v }));
                        }}
                        placeholder="123"
                        fullWidth size="small"
                        type="password"
                        inputProps={{ maxLength: 4 }}
                      />
                    </Grid>
                  </Grid>
                </Box>
              )}
            </Paper>
          )}

          {/* STEP 2: Review */}
          {step === 2 && (
            <Paper
              elevation={0}
              sx={{ p: 4, borderRadius: 4, border: "1.5px solid rgba(108,99,255,0.1)" }}
            >
              <Typography variant="h6" fontWeight={700} mb={3}>📋 {t("checkout_review")}</Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ letterSpacing: 1 }}>
                    {t("checkout_delivery").toUpperCase()}
                  </Typography>
                  <Box sx={{ mt: 1, p: 2, bgcolor: "#f8f7ff", borderRadius: 2 }}>
                    <Typography variant="body2" fontWeight={700}>{customer.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{customer.email}</Typography>
                    {customer.phone && <Typography variant="body2" color="text.secondary">{customer.phone}</Typography>}
                    <Typography variant="body2" color="text.secondary" mt={0.5}>
                      {address.street}, {address.city}, {address.country}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ letterSpacing: 1 }}>
                    {t("checkout_payment").toUpperCase()}
                  </Typography>
                  <Box sx={{ mt: 1, p: 2, bgcolor: "#f8f7ff", borderRadius: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      {payMethod === "card" ? <CreditCardIcon color="primary" fontSize="small" /> : <MoneyIcon sx={{ color: "#00c48c" }} fontSize="small" />}
                      <Typography variant="body2" fontWeight={700}>
                        {payMethod === "card" ? t("pay_card") : t("pay_cash")}
                      </Typography>
                    </Box>
                    {payMethod === "card" && card.number && (
                      <Typography variant="caption" color="text.secondary">
                        **** **** **** {card.number.replace(/\s/g, "").slice(-4)}
                      </Typography>
                    )}
                  </Box>
                </Grid>
              </Grid>

              <Divider sx={{ my: 3 }} />

              <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ letterSpacing: 1 }}>
                {t("cart_items").toUpperCase()}
              </Typography>
              <Box sx={{ mt: 1.5 }}>
                {cart.map((item) => (
                  <Box key={item._id} sx={{ display: "flex", justifyContent: "space-between", py: 1, borderBottom: "1px solid #f0f0f0" }}>
                    <Typography variant="body2" sx={{ maxWidth: "70%" }} noWrap>
                      {item.title} × {item.quantity}
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Paper>
          )}

          {/* Error */}
          {error && (
            <Alert severity="error" sx={{ mt: 2, borderRadius: 3 }}>{error}</Alert>
          )}

          {/* Navigation buttons */}
          <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
            {step > 0 && (
              <Button
                variant="outlined"
                onClick={() => { setStep((s) => s - 1); setError(""); }}
                sx={{ borderRadius: 2.5 }}
              >
                ← {t("back")}
              </Button>
            )}
            {step < 2 ? (
              <Button
                variant="contained"
                onClick={handleNext}
                sx={{ borderRadius: 2.5, flexGrow: 1 }}
              >
                {t("next")} →
              </Button>
            ) : (
              <Button
                variant="contained"
                size="large"
                startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <LockIcon />}
                onClick={handlePlaceOrder}
                disabled={loading}
                sx={{
                  flexGrow: 1, borderRadius: 2.5, py: 1.5, fontWeight: 700,
                  background: "linear-gradient(135deg,#6c63ff,#3d35cc)",
                  boxShadow: "0 8px 24px rgba(108,99,255,0.35)",
                }}
              >
                {loading ? t("placing_order") : t("place_order")}
              </Button>
            )}
          </Box>
        </Grid>

        {/* ── Right: Order summary ── */}
        <Grid item xs={12} md={5}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 4, p: 3,
              border: "1.5px solid rgba(108,99,255,0.1)",
              position: "sticky", top: 80,
            }}
          >
            <Typography variant="h6" fontWeight={800} mb={3}>
              📦 {t("cart_summary")}
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 2 }}>
              {cart.map((item) => (
                <Box key={item._id} sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                  <Box
                    component="img"
                    src={item.cover}
                    alt={item.title}
                    onError={(e) => { e.target.src = "https://placehold.co/40x52/6c63ff/fff?text=📚"; }}
                    sx={{ width: 40, height: 52, borderRadius: 1, objectFit: "cover", flexShrink: 0 }}
                  />
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography variant="caption" fontWeight={700} noWrap sx={{ display: "block" }}>
                      {item.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      × {item.quantity}
                    </Typography>
                  </Box>
                  <Typography variant="body2" fontWeight={700}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
              <Typography color="text.secondary">{t("subtotal")}</Typography>
              <Typography fontWeight={600}>${subtotal.toFixed(2)}</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
              <Typography color="text.secondary">{t("shipping")}</Typography>
              <Typography fontWeight={600}>${SHIPPING.toFixed(2)}</Typography>
            </Box>

            <Divider />

            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
              <Typography variant="h6" fontWeight={800}>{t("total")}</Typography>
              <Typography
                variant="h6" fontWeight={800}
                sx={{
                  background: "linear-gradient(135deg,#6c63ff,#3d35cc)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ${(subtotal + SHIPPING).toFixed(2)}
              </Typography>
            </Box>

            <Box sx={{ mt: 2, p: 1.5, bgcolor: "#e6faf5", borderRadius: 2, display: "flex", alignItems: "center", gap: 1 }}>
              <LockIcon sx={{ fontSize: 14, color: "#00c48c" }} />
              <Typography variant="caption" color="#00c48c" fontWeight={600}>
                {t("secure_payment")}
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
