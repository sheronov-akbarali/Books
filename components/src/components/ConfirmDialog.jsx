import { useTranslation } from "react-i18next";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Typography, Box,
} from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

export default function ConfirmDialog({ open, title, message, onConfirm, onCancel }) {
  const { t } = useTranslation();
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth="xs"
      fullWidth
      PaperProps={{ sx: { borderRadius: 4 } }}
    >
      <DialogTitle>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 40, height: 40, borderRadius: 2,
              bgcolor: "#fff3e0",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <WarningAmberIcon sx={{ color: "#ff9f43" }} />
          </Box>
          <Typography fontWeight={700}>{title || t("confirm_delete_title")}</Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
          {message || t("confirm_delete_msg")}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onCancel} variant="outlined" sx={{ borderRadius: 2.5 }}>
          {t("cancel")}
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
          sx={{ borderRadius: 2.5 }}
        >
          {t("confirm_btn")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
