import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import "./i18n/i18n";

const theme = createTheme({
  palette: {
    primary:   { main: "#6c63ff", light: "#9c95ff", dark: "#3d35cc" },
    secondary: { main: "#ff6584", light: "#ff96a9", dark: "#cc3457" },
    success:   { main: "#00c48c" },
    warning:   { main: "#ffb800" },
    error:     { main: "#ff4d67" },
    background:{ default: "#f0f2ff", paper: "#ffffff" },
    text:      { primary: "#1a1a2e", secondary: "#64748b" },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', sans-serif",
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 600 },
  },
  shape: { borderRadius: 14 },
  shadows: [
    "none",
    "0 1px 4px rgba(108,99,255,0.08)",
    "0 2px 8px rgba(108,99,255,0.10)",
    "0 4px 16px rgba(108,99,255,0.12)",
    "0 6px 24px rgba(108,99,255,0.14)",
    "0 8px 32px rgba(108,99,255,0.16)",
    ...Array(19).fill("none"),
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 10,
          fontWeight: 700,
          letterSpacing: 0.2,
          padding: "10px 22px",
        },
        containedPrimary: {
          background: "linear-gradient(135deg, #6c63ff 0%, #3d35cc 100%)",
          boxShadow: "0 4px 15px rgba(108,99,255,0.4)",
          "&:hover": {
            background: "linear-gradient(135deg, #7d75ff 0%, #4d45dc 100%)",
            boxShadow: "0 6px 20px rgba(108,99,255,0.5)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 18,
          boxShadow: "0 2px 20px rgba(108,99,255,0.08)",
          border: "1px solid rgba(108,99,255,0.06)",
          transition: "transform 0.25s ease, box-shadow 0.25s ease",
          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: "0 12px 40px rgba(108,99,255,0.18)",
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { boxShadow: "0 2px 20px rgba(108,99,255,0.12)" },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 600 },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 10,
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#6c63ff",
            },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { borderRadius: 16 },
      },
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
