import { Box, CircularProgress, Typography } from "@mui/material";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";

export default function Loader({ message }) {
  return (
    <Box
      sx={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        py: 12, gap: 2.5,
      }}
    >
      <Box sx={{ position: "relative", display: "inline-flex" }}>
        <CircularProgress
          size={64} thickness={3.5}
          sx={{ color: "primary.main" }}
        />
        <Box
          sx={{
            position: "absolute", inset: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <AutoStoriesIcon color="primary" fontSize="small" />
        </Box>
      </Box>
      {message && (
        <Typography
          variant="body1"
          color="text.secondary"
          fontWeight={500}
          sx={{ letterSpacing: 0.3 }}
        >
          {message}
        </Typography>
      )}
    </Box>
  );
}
