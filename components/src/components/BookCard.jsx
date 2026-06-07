import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import {
  Card, CardMedia, CardContent, CardActions,
  Typography, Button, Chip, Box, Rating, Tooltip, IconButton,
} from "@mui/material";
import InfoOutlinedIcon  from "@mui/icons-material/InfoOutlined";
import FavoriteIcon       from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartIcon   from "@mui/icons-material/ShoppingCart";
import CheckIcon          from "@mui/icons-material/Check";

const GENRE_STYLES = {
  Classic:          { bg: "#6d4c41", light: "#efebe9" },
  Fiction:          { bg: "#1565c0", light: "#e3f2fd" },
  Dystopian:        { bg: "#b71c1c", light: "#ffebee" },
  Romance:          { bg: "#ad1457", light: "#fce4ec" },
  Fantasy:          { bg: "#6a1b9a", light: "#f3e5f5" },
  Adventure:        { bg: "#e65100", light: "#fff3e0" },
  Thriller:         { bg: "#212121", light: "#f5f5f5" },
  "Science Fiction":{ bg: "#01579b", light: "#e1f5fe" },
  Children:         { bg: "#1b5e20", light: "#e8f5e9" },
  Default:          { bg: "#455a64", light: "#eceff1" },
};

export default function BookCard({ book, onDetailClick }) {
  const { t } = useTranslation();
  const { addToCart, isInCart } = useCart();
  const [liked, setLiked] = useState(false);
  const navigate = useNavigate();
  const inCart = isInCart(book._id);
  const gs = GENRE_STYLES[book.genre] || GENRE_STYLES.Default;

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "visible",
      }}
    >
      {/* ── Availability ribbon ── */}
      <Chip
        label={book.available ? t("available") : t("unavailable")}
        size="small"
        color={book.available ? "success" : "error"}
        sx={{
          position: "absolute", top: 14, right: -4,
          zIndex: 2, fontWeight: 700, fontSize: 11,
          borderRadius: "6px 0 0 6px",
          "& .MuiChip-label": { px: 1.2 },
        }}
      />

      {/* ── Like button ── */}
      <IconButton
        onClick={() => setLiked(!liked)}
        size="small"
        sx={{
          position: "absolute", top: 10, left: 10, zIndex: 2,
          bgcolor: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(6px)",
          boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
          width: 34, height: 34,
          "&:hover": { bgcolor: "white", transform: "scale(1.1)" },
          transition: "all 0.2s",
        }}
      >
        {liked
          ? <FavoriteIcon sx={{ fontSize: 17, color: "#ff6584" }} />
          : <FavoriteBorderIcon sx={{ fontSize: 17 }} />
        }
      </IconButton>

      {/* ── Cover ── */}
      <Box
        sx={{
          position: "relative", overflow: "hidden",
          borderRadius: "18px 18px 0 0", cursor: "pointer",
        }}
        onClick={() => navigate(`/books/${book._id}`)}
      >
        <CardMedia
          component="img"
          image={book.cover}
          alt={book.title}
          sx={{
            height: 230,
            objectFit: "cover",
            bgcolor: gs.light,
            transition: "transform 0.35s ease",
            "&:hover": { transform: "scale(1.05)" },
          }}
          onError={(e) => {
            e.target.src = `https://placehold.co/300x230/${gs.bg.replace("#","")}/ffffff?text=📚`;
          }}
        />
        {/* overlay on hover */}
        <Box
          sx={{
            position: "absolute", inset: 0,
            background: `linear-gradient(180deg, transparent 50%, ${gs.bg}cc 100%)`,
            opacity: 0,
            transition: "opacity 0.3s",
            ".MuiCard-root:hover &": { opacity: 1 },
          }}
        />
      </Box>

      <CardContent sx={{ flexGrow: 1, pb: 1, pt: 2 }}>
        {/* Genre tag */}
        <Chip
          label={book.genre}
          size="small"
          sx={{
            bgcolor: gs.bg, color: "white",
            fontWeight: 700, fontSize: 10, mb: 1.2,
            height: 22,
          }}
        />

        {/* Title */}
        <Typography
          variant="subtitle1"
          fontWeight={700}
          sx={{
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            lineHeight: 1.35,
            minHeight: "2.7em",
            mb: 0.5,
          }}
        >
          {book.title}
        </Typography>

        {/* Author */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontSize: 12 }}>
          ✍️ {book.author}
        </Typography>

        {/* Rating */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1.5 }}>
          <Rating value={book.rating} precision={0.1} size="small" readOnly />
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            {book.rating}
          </Typography>
        </Box>

        {/* Price + Year */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography
            variant="h6"
            fontWeight={800}
            sx={{
              background: "linear-gradient(135deg, #6c63ff, #3d35cc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ${book.price}
          </Typography>
          <Typography variant="caption" color="text.disabled" sx={{ fontSize: 11 }}>
            📅 {book.year}
          </Typography>
        </Box>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2.5, pt: 0, gap: 1 }}>
        <Tooltip title={t("detail")}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<InfoOutlinedIcon />}
            onClick={() => onDetailClick ? onDetailClick(book) : navigate(`/books/${book._id}`)}
            sx={{
              flex: 1, borderRadius: 2.5,
              borderColor: "rgba(108,99,255,0.4)",
              color: "primary.main",
              "&:hover": { borderColor: "primary.main", bgcolor: "#f4f3ff" },
            }}
          >
            {t("detail")}
          </Button>
        </Tooltip>
        <Tooltip title={book.available ? (inCart ? t("in_cart") : t("add_to_cart")) : t("not_available")}>
          <span style={{ flex: 1 }}>
            <Button
              variant={inCart ? "outlined" : "contained"}
              size="small"
              startIcon={inCart ? <CheckIcon /> : <ShoppingCartIcon />}
              disabled={!book.available}
              onClick={() => inCart ? navigate("/cart") : addToCart(book)}
              sx={{
                width: "100%", borderRadius: 2.5,
                ...(inCart && {
                  borderColor: "success.main",
                  color: "success.main",
                  "&:hover": { bgcolor: "success.light", borderColor: "success.main" },
                }),
              }}
            >
              {inCart ? t("in_cart") : t("buy")}
            </Button>
          </span>
        </Tooltip>
      </CardActions>
    </Card>
  );
}
