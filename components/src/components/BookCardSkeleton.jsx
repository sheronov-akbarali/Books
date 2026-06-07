import { Card, CardContent, Skeleton, Box } from "@mui/material";

export default function BookCardSkeleton() {
  return (
    <Card sx={{ height: "100%", overflow: "hidden" }}>
      <Skeleton variant="rectangular" height={230} animation="wave" sx={{ borderRadius: 0 }} />
      <CardContent>
        <Skeleton variant="rounded" width={68} height={22} sx={{ mb: 1.5, borderRadius: 1 }} animation="wave" />
        <Skeleton variant="text" height={26} animation="wave" />
        <Skeleton variant="text" height={22} animation="wave" />
        <Skeleton variant="text" width="55%" height={18} sx={{ mb: 1.5 }} animation="wave" />
        <Box sx={{ display: "flex", gap: 0.5, mb: 1.5 }}>
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} variant="circular" width={16} height={16} animation="wave" />
          ))}
          <Skeleton variant="text" width={24} height={16} animation="wave" />
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Skeleton variant="text" width={56} height={30} animation="wave" />
          <Skeleton variant="text" width={44} height={18} animation="wave" />
        </Box>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Skeleton variant="rounded" height={36} sx={{ flex: 1, borderRadius: 2.5 }} animation="wave" />
          <Skeleton variant="rounded" height={36} sx={{ flex: 1, borderRadius: 2.5 }} animation="wave" />
        </Box>
      </CardContent>
    </Card>
  );
}
