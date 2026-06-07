import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "../i18n/i18n";
import { useCart } from "../context/CartContext";
import {
  AppBar, Toolbar, Typography, Button, IconButton, Drawer,
  List, ListItem, ListItemButton, ListItemText, Box,
  useMediaQuery, useTheme, Menu, MenuItem, Badge, Divider,
} from "@mui/material";
import MenuIcon              from "@mui/icons-material/Menu";
import AutoStoriesIcon       from "@mui/icons-material/AutoStories";
import HomeIcon              from "@mui/icons-material/Home";
import LibraryBooksIcon      from "@mui/icons-material/LibraryBooks";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import ShoppingCartIcon      from "@mui/icons-material/ShoppingCart";
import TranslateIcon         from "@mui/icons-material/Translate";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const LANGUAGES = [
  { code: "uz", label: "O'zbekcha", flag: "🇺🇿" },
  { code: "ru", label: "Русский",   flag: "🇷🇺" },
  { code: "en", label: "English",   flag: "🇬🇧" },
  { code: "zh", label: "中文",      flag: "🇨🇳" },
];

export default function Navbar() {
  const { t }          = useTranslation();
  const { itemCount }  = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langAnchor, setLangAnchor] = useState(null);
  const location = useLocation();
  const theme    = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const currentLang = LANGUAGES.find((l) => l.code === i18n.language) || LANGUAGES[0];

  const navLinks = [
    { label: t("nav_home"),  to: "/",      icon: <HomeIcon fontSize="small" /> },
    { label: t("nav_books"), to: "/books", icon: <LibraryBooksIcon fontSize="small" /> },
    { label: t("nav_admin"), to: "/admin", icon: <AdminPanelSettingsIcon fontSize="small" /> },
  ];

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  const changeLang = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem("lang", code);
    setLangAnchor(null);
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <Toolbar sx={{ px: { xs: 2, md: 5 }, minHeight: { xs: 64, md: 72 } }}>

          {/* Logo */}
          <Box
            component={Link} to="/"
            sx={{
              display: "flex", alignItems: "center", gap: 1.5,
              textDecoration: "none", color: "white",
              flexGrow: { xs: 1, md: 0 }, mr: { md: 5 },
            }}
          >
            <Box
              sx={{
                width: 40, height: 40, borderRadius: 2.5,
                background: "linear-gradient(135deg,#6c63ff,#ff6584)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 4px 12px rgba(108,99,255,0.4)",
              }}
            >
              <AutoStoriesIcon sx={{ fontSize: 22 }} />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={800} letterSpacing={0.5} lineHeight={1}>
                {t("nav_brand")}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.5, fontSize: 10 }}>
                Premium Books
              </Typography>
            </Box>
          </Box>

          {/* Desktop Nav */}
          {!isMobile && (
            <Box sx={{ display: "flex", gap: 0.5, flexGrow: 1 }}>
              {navLinks.map((link) => (
                <Button
                  key={link.to}
                  component={Link}
                  to={link.to}
                  startIcon={link.icon}
                  sx={{
                    color: isActive(link.to) ? "white" : "rgba(255,255,255,0.65)",
                    px: 2.5, py: 1, borderRadius: 2,
                    bgcolor: isActive(link.to) ? "rgba(108,99,255,0.3)" : "transparent",
                    fontWeight: isActive(link.to) ? 700 : 500,
                    "&:hover": { bgcolor: "rgba(255,255,255,0.08)", color: "white" },
                    transition: "all 0.2s",
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Cart Button */}
          <IconButton
            component={Link}
            to="/cart"
            sx={{
              color: "white",
              bgcolor: isActive("/cart") ? "rgba(108,99,255,0.4)" : "rgba(255,255,255,0.08)",
              borderRadius: 2.5,
              mr: 1,
              "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
            }}
          >
            <Badge
              badgeContent={itemCount}
              color="error"
              sx={{ "& .MuiBadge-badge": { fontWeight: 700, fontSize: 11 } }}
            >
              <ShoppingCartIcon fontSize="small" />
            </Badge>
          </IconButton>

          {/* Language */}
          <Button
            onClick={(e) => setLangAnchor(e.currentTarget)}
            endIcon={<KeyboardArrowDownIcon sx={{ fontSize: "14px !important" }} />}
            startIcon={<TranslateIcon sx={{ fontSize: "16px !important" }} />}
            sx={{
              color: "white",
              bgcolor: "rgba(255,255,255,0.08)",
              borderRadius: 2,
              px: 1.5, py: 0.8,
              fontSize: 12,
              fontWeight: 600,
              border: "1px solid rgba(255,255,255,0.12)",
              "&:hover": { bgcolor: "rgba(255,255,255,0.14)" },
              minWidth: 0,
            }}
          >
            <Box component="span" sx={{ mr: 0.4 }}>{currentLang.flag}</Box>
            {!isMobile && currentLang.code.toUpperCase()}
          </Button>

          <Menu
            anchorEl={langAnchor}
            open={Boolean(langAnchor)}
            onClose={() => setLangAnchor(null)}
            PaperProps={{
              sx: {
                mt: 1, borderRadius: 3, minWidth: 168,
                boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
                border: "1px solid rgba(108,99,255,0.15)",
                overflow: "hidden",
                bgcolor: "#1a1830",
              },
            }}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          >
            <Box sx={{ px: 2, py: 1.2, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.45)", fontWeight: 700, letterSpacing: 1 }}>
                🌐 LANGUAGE
              </Typography>
            </Box>
            {LANGUAGES.map((lang) => (
              <MenuItem
                key={lang.code}
                onClick={() => changeLang(lang.code)}
                selected={lang.code === i18n.language}
                sx={{
                  py: 1.3, px: 2, gap: 1.5, color: "rgba(255,255,255,0.8)",
                  "&.Mui-selected": {
                    bgcolor: "rgba(108,99,255,0.25)",
                    color: "white",
                    fontWeight: 700,
                  },
                  "&:hover": { bgcolor: "rgba(255,255,255,0.06)" },
                }}
              >
                <Box sx={{ fontSize: "1.2rem" }}>{lang.flag}</Box>
                <Typography variant="body2" fontWeight={lang.code === i18n.language ? 700 : 400}>
                  {lang.label}
                </Typography>
                {lang.code === i18n.language && (
                  <Box sx={{ ml: "auto", width: 7, height: 7, borderRadius: "50%", bgcolor: "#6c63ff" }} />
                )}
              </MenuItem>
            ))}
          </Menu>

          {/* Mobile hamburger */}
          {isMobile && (
            <IconButton color="inherit" onClick={() => setDrawerOpen(true)} sx={{ ml: 0.5 }}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right" open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            background: "linear-gradient(180deg,#0f0c29 0%,#302b63 100%)",
          },
        }}
      >
        <Box sx={{ px: 3, py: 3, display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 40, height: 40, borderRadius: 2.5,
              background: "linear-gradient(135deg,#6c63ff,#ff6584)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <AutoStoriesIcon sx={{ color: "white", fontSize: 22 }} />
          </Box>
          <Typography variant="h6" fontWeight={800} color="white">{t("nav_brand")}</Typography>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ ml: "auto", color: "rgba(255,255,255,0.5)" }}>
            ✕
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

        <List sx={{ px: 2, py: 2 }}>
          {navLinks.map((link) => (
            <ListItem key={link.to} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={Link} to={link.to}
                onClick={() => setDrawerOpen(false)}
                selected={isActive(link.to)}
                sx={{
                  borderRadius: 2.5, py: 1.5,
                  color: "rgba(255,255,255,0.75)",
                  "&.Mui-selected": { bgcolor: "rgba(108,99,255,0.3)", color: "white" },
                  "&:hover": { bgcolor: "rgba(255,255,255,0.06)", color: "white" },
                }}
              >
                <Box sx={{ mr: 2, opacity: 0.8 }}>{link.icon}</Box>
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{ fontWeight: isActive(link.to) ? 700 : 500, fontSize: 15 }}
                />
              </ListItemButton>
            </ListItem>
          ))}
          {/* Cart in drawer */}
          <ListItem disablePadding>
            <ListItemButton
              component={Link} to="/cart"
              onClick={() => setDrawerOpen(false)}
              sx={{ borderRadius: 2.5, py: 1.5, color: "rgba(255,255,255,0.75)", "&:hover": { bgcolor: "rgba(255,255,255,0.06)" } }}
            >
              <Badge badgeContent={itemCount} color="error" sx={{ mr: 2 }}>
                <ShoppingCartIcon fontSize="small" />
              </Badge>
              <ListItemText primary="Cart" primaryTypographyProps={{ fontWeight: 500, fontSize: 15 }} />
            </ListItemButton>
          </ListItem>
        </List>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mx: 2 }} />

        <Box sx={{ px: 3, py: 2 }}>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", fontWeight: 700, letterSpacing: 1 }}>
            🌐 LANGUAGE
          </Typography>
          <Box sx={{ display: "flex", gap: 1, mt: 1.5, flexWrap: "wrap" }}>
            {LANGUAGES.map((lang) => (
              <Button
                key={lang.code}
                size="small"
                onClick={() => changeLang(lang.code)}
                sx={{
                  minWidth: 0, px: 1.5, py: 0.7, borderRadius: 2,
                  bgcolor: lang.code === i18n.language ? "rgba(108,99,255,0.35)" : "rgba(255,255,255,0.06)",
                  color: "white",
                  border: lang.code === i18n.language ? "1px solid rgba(108,99,255,0.6)" : "1px solid transparent",
                  fontWeight: lang.code === i18n.language ? 700 : 400,
                  fontSize: 12,
                }}
              >
                {lang.flag} {lang.code.toUpperCase()}
              </Button>
            ))}
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
