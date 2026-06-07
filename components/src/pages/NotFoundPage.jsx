import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Box, Typography, Button, Container, Paper } from "@mui/material";
import HomeIcon        from "@mui/icons-material/Home";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";

export default function NotFoundPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(160deg, #f4f3ff 0%, #ffffff 100%)",
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            textAlign: "center", py: 8, px: 4,
            borderRadius: 5,
            border: "1.5px solid rgba(108,99,255,0.12)",
            boxShadow: "0 12px 40px rgba(108,99,255,0.1)",
          }}
        >
          <Typography sx={{ fontSize: "5rem", lineHeight: 1, mb: 2 }}>📚</Typography>
          <Typography
            variant="h1"
            fontWeight={900}
            sx={{
              fontSize: "6rem",
              background: "linear-gradient(135deg,#6c63ff,#ff6584)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1,
              mb: 2,
            }}
          >
            404
          </Typography>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            {t("not_found_title")}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4, lineHeight: 1.7 }}>
            {t("not_found_msg")}
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
            <Button
              variant="contained"
              startIcon={<HomeIcon />}
              size="large"
              onClick={() => navigate("/")}
              sx={{ borderRadius: 3, px: 3 }}
            >
              {t("go_home")}
            </Button>
            <Button
              variant="outlined"
              startIcon={<LibraryBooksIcon />}
              size="large"
              onClick={() => navigate("/books")}
              sx={{ borderRadius: 3, px: 3 }}
            >
              {t("nav_books")}
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
