import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Box, Container, Typography, Button, Grid, Paper, Chip, Avatar,
} from "@mui/material";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import VerifiedIcon from "@mui/icons-material/Verified";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BookCard from "../components/BookCard";
import BookCardSkeleton from "../components/BookCardSkeleton";
import { useBooks } from "../hooks/useBooks";

export default function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { books, loading } = useBooks({ sort: "rating" });
  const topBooks = books.slice(0, 4);

  const features = [
    { icon: <LibraryBooksIcon sx={{ fontSize: 28 }} />, title: t("feat1_title"), desc: t("feat1_desc"), color: "#6c63ff", bg: "#f4f3ff" },
    { icon: <VerifiedIcon     sx={{ fontSize: 28 }} />, title: t("feat2_title"), desc: t("feat2_desc"), color: "#00c48c", bg: "#e6faf5" },
    { icon: <LocalShippingIcon sx={{ fontSize: 28 }} />, title: t("feat3_title"), desc: t("feat3_desc"), color: "#ff9f43", bg: "#fff5ea" },
    { icon: <SupportAgentIcon  sx={{ fontSize: 28 }} />, title: t("feat4_title"), desc: t("feat4_desc"), color: "#ff6584", bg: "#fff0f3" },
  ];

  return (
    <Box>

      {/* ── HERO ── */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #6c63ff 0%, #3d35cc 60%, #1a0e8c 100%)",
          color: "white",
          py: { xs: 9, md: 13 },
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative blobs */}
        {[
          { w: 480, h: 480, top: -160, right: -120, opacity: 0.07 },
          { w: 340, h: 340, bottom: -100, left: -80,  opacity: 0.06 },
          { w: 200, h: 200, top: "30%",  right: "25%", opacity: 0.04 },
        ].map((b, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute", borderRadius: "50%",
              width: b.w, height: b.h, top: b.top, right: b.right,
              bottom: b.bottom, left: b.left,
              background: `rgba(255,255,255,${b.opacity})`,
              backdropFilter: "blur(1px)",
            }}
          />
        ))}

        <Container maxWidth="lg" sx={{ position: "relative" }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={7}>
              <Chip
                label={t("hero_badge")}
                sx={{
                  bgcolor: "rgba(255,255,255,0.14)",
                  color: "white",
                  mb: 2.5,
                  fontWeight: 700,
                  fontSize: 13,
                  border: "1px solid rgba(255,255,255,0.25)",
                  backdropFilter: "blur(8px)",
                  "& .MuiChip-label": { px: 1.5 },
                }}
              />
              <Typography
                variant="h2"
                fontWeight={800}
                sx={{
                  fontSize: { xs: "2.2rem", md: "3.4rem" },
                  mb: 1.5, lineHeight: 1.15,
                }}
              >
                {t("hero_title1")}
              </Typography>
              <Typography
                variant="h2"
                fontWeight={800}
                sx={{
                  fontSize: { xs: "2.2rem", md: "3.4rem" },
                  mb: 3, lineHeight: 1.15,
                  background: "linear-gradient(90deg, #ffd54f, #ffab40)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {t("hero_title2")}
              </Typography>
              <Typography
                variant="h6"
                sx={{ opacity: 0.82, mb: 4.5, fontWeight: 400, lineHeight: 1.7, maxWidth: 520 }}
              >
                {t("hero_sub")}
              </Typography>

              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate("/books")}
                  sx={{
                    bgcolor: "white",
                    color: "#6c63ff",
                    fontWeight: 800,
                    px: 4,
                    py: 1.5,
                    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
                    "&:hover": { bgcolor: "#f4f3ff", transform: "translateY(-2px)" },
                    transition: "all 0.2s",
                  }}
                >
                  {t("hero_btn_browse")}
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate("/admin")}
                  sx={{
                    color: "white",
                    borderColor: "rgba(255,255,255,0.45)",
                    px: 4, py: 1.5,
                    "&:hover": {
                      borderColor: "white",
                      bgcolor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  {t("hero_btn_admin")}
                </Button>
              </Box>

              {/* Stats row */}
              <Box sx={{ display: "flex", gap: 4, mt: 5, flexWrap: "wrap" }}>
                {[
                  { num: "10K+",  label: "Books" },
                  { num: "4.8★",  label: "Avg. Rating" },
                  { num: "24h",   label: "Delivery" },
                ].map((s) => (
                  <Box key={s.label}>
                    <Typography variant="h5" fontWeight={800}>{s.num}</Typography>
                    <Typography variant="caption" sx={{ opacity: 0.65 }}>{s.label}</Typography>
                  </Box>
                ))}
              </Box>
            </Grid>

            {/* Right: floating book cards */}
            <Grid item xs={12} md={5} sx={{ display: { xs: "none", md: "flex" }, justifyContent: "center" }}>
              <Box sx={{ position: "relative", width: 320, height: 320 }}>
                {["📖", "📚", "🔖", "✏️", "🎓"].map((emoji, i) => {
                  const positions = [
                    { top: 0,   left: 60,  rot: -8,  size: 90 },
                    { top: 80,  left: 180, rot: 6,   size: 80 },
                    { top: 200, left: 30,  rot: -4,  size: 75 },
                    { top: 200, left: 190, rot: 10,  size: 70 },
                    { top: 100, left: 95,  rot: 0,   size: 100 },
                  ];
                  const pos = positions[i];
                  return (
                    <Paper
                      key={i}
                      elevation={6}
                      sx={{
                        position: "absolute",
                        top: pos.top, left: pos.left,
                        width: pos.size, height: pos.size,
                        borderRadius: 3,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: pos.size * 0.38,
                        transform: `rotate(${pos.rot}deg)`,
                        bgcolor: "rgba(255,255,255,0.12)",
                        backdropFilter: "blur(12px)",
                        border: "1px solid rgba(255,255,255,0.25)",
                        color: "white",
                        transition: "transform 0.3s",
                        "&:hover": { transform: `rotate(${pos.rot}deg) scale(1.1)` },
                        zIndex: i === 4 ? 2 : 1,
                      }}
                    >
                      {emoji}
                    </Paper>
                  );
                })}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── FEATURES ── */}
      <Container maxWidth="lg" sx={{ py: 7 }}>
        <Grid container spacing={3}>
          {features.map((f, i) => (
            <Grid key={i} item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 3.5, textAlign: "center",
                  border: "1.5px solid",
                  borderColor: f.color + "22",
                  bgcolor: "white",
                  borderRadius: 4,
                  transition: "all 0.25s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: `0 12px 32px ${f.color}22`,
                    borderColor: f.color + "55",
                  },
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: f.bg, color: f.color,
                    width: 60, height: 60,
                    mx: "auto", mb: 2,
                    borderRadius: 3,
                  }}
                >
                  {f.icon}
                </Avatar>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  {f.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {f.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ── TOP BOOKS ── */}
      <Box sx={{ bgcolor: "#f8f7ff", py: 7 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", mb: 4 }}>
            <Box>
              <Chip label="🏆 TOP" color="primary" size="small" sx={{ mb: 1 }} />
              <Typography variant="h4" fontWeight={800}>{t("top_books")}</Typography>
              <Typography variant="body1" color="text.secondary" mt={0.5}>
                {t("top_books_sub")}
              </Typography>
            </Box>
            <Button
              variant="outlined"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate("/books")}
              sx={{ display: { xs: "none", sm: "flex" }, borderRadius: 2.5 }}
            >
              {t("see_all")}
            </Button>
          </Box>

          <Grid container spacing={3}>
            {loading
              ? [...Array(4)].map((_, i) => (
                  <Grid key={i} item xs={12} sm={6} md={3}>
                    <BookCardSkeleton />
                  </Grid>
                ))
              : topBooks.map((book) => (
                  <Grid key={book.id} item xs={12} sm={6} md={3}>
                    <BookCard book={book} />
                  </Grid>
                ))}
          </Grid>

          <Box sx={{ textAlign: "center", mt: 4, display: { sm: "none" } }}>
            <Button variant="outlined" size="large" onClick={() => navigate("/books")}>
              {t("see_all")}
            </Button>
          </Box>
        </Container>
      </Box>

      {/* ── CTA BANNER ── */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #ff6584 0%, #cc3457 100%)",
          color: "white",
          py: 8,
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""', position: "absolute",
            top: -80, right: -80,
            width: 300, height: 300, borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.06)",
          },
        }}
      >
        <Container maxWidth="md" sx={{ position: "relative" }}>
          <Typography variant="h4" fontWeight={800} mb={1.5}>
            {t("cta_title")} 📖
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.88, mb: 4, fontWeight: 400 }}>
            {t("cta_sub")}
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/books")}
            endIcon={<ArrowForwardIcon />}
            sx={{
              bgcolor: "white",
              color: "#cc3457",
              fontWeight: 800,
              px: 5, py: 1.6,
              boxShadow: "0 8px 25px rgba(0,0,0,0.18)",
              "&:hover": { bgcolor: "#fff0f3", transform: "translateY(-2px)" },
              transition: "all 0.2s",
            }}
          >
            {t("cta_btn")}
          </Button>
        </Container>
      </Box>

      {/* ── FOOTER ── */}
      <Box
        sx={{
          bgcolor: "#100e2a",
          color: "rgba(255,255,255,0.55)",
          py: 3.5,
          textAlign: "center",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <Typography variant="body2">{t("footer_copy")} 📚</Typography>
      </Box>
    </Box>
  );
}
