'use client';

import { Box, Typography, Stack, Button, alpha, useTheme } from '@mui/material';
import { Home, ArrowBack } from '@mui/icons-material';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `
          radial-gradient(ellipse at 30% 50%, ${alpha(theme.palette.primary.main, 0.06)} 0%, transparent 50%),
          ${theme.palette.background.default}
        `,
      }}
    >
      <Stack alignItems="center" spacing={3} textAlign="center" sx={{ px: 3 }}>
        <Typography
          variant="h1"
          fontWeight={900}
          sx={{
            fontSize: { xs: '5rem', md: '8rem' },
            background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            lineHeight: 1,
          }}
        >
          404
        </Typography>
        <Typography variant="h5" fontWeight={600}>
          Page Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" maxWidth={400}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </Typography>
        <Stack direction="row" spacing={2} mt={1}>
          <Button variant="outlined" startIcon={<ArrowBack />} onClick={() => router.back()}>
            Go Back
          </Button>
          <Button variant="contained" startIcon={<Home />} onClick={() => router.push('/dashboard')}>
            Dashboard
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
