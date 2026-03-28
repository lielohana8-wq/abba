import { Box, Skeleton, Stack, Grid } from '@mui/material';

export default function DashboardLoading() {
  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Header skeleton */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Skeleton variant="text" width={200} height={36} />
          <Skeleton variant="text" width={300} height={20} />
        </Box>
        <Skeleton variant="rounded" width={130} height={40} sx={{ borderRadius: 2.5 }} />
      </Stack>

      {/* Stat cards */}
      <Grid container spacing={2.5} mb={3}>
        {[1, 2, 3, 4].map((i) => (
          <Grid item xs={6} md={3} key={i}>
            <Skeleton variant="rounded" height={120} sx={{ borderRadius: 4 }} />
          </Grid>
        ))}
      </Grid>

      {/* Chart area */}
      <Grid container spacing={2.5}>
        <Grid item xs={12} md={8}>
          <Skeleton variant="rounded" height={380} sx={{ borderRadius: 4 }} />
        </Grid>
        <Grid item xs={12} md={4}>
          <Skeleton variant="rounded" height={380} sx={{ borderRadius: 4 }} />
        </Grid>
      </Grid>
    </Box>
  );
}
