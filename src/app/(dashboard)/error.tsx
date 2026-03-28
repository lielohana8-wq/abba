'use client';

import { useEffect } from 'react';
import { Box, Typography, Stack, Button, alpha, useTheme } from '@mui/material';
import { ErrorOutline, Refresh, Home } from '@mui/icons-material';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const theme = useTheme();

  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <Box
      sx={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
      }}
    >
      <Stack alignItems="center" spacing={3} textAlign="center" maxWidth={500}>
        <Box
          sx={{
            p: 3,
            borderRadius: '50%',
            bgcolor: alpha(theme.palette.error.main, 0.08),
          }}
        >
          <ErrorOutline sx={{ fontSize: 48, color: theme.palette.error.main }} />
        </Box>

        <Typography variant="h5" fontWeight={700}>
          Something went wrong
        </Typography>

        <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
          An unexpected error occurred. This has been logged and our team will investigate.
          You can try refreshing the page or go back to the dashboard.
        </Typography>

        {process.env.NODE_ENV === 'development' && (
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.error.main, 0.04),
              border: `1px solid ${alpha(theme.palette.error.main, 0.15)}`,
              width: '100%',
              textAlign: 'left',
            }}
          >
            <Typography variant="caption" fontFamily="monospace" color="error.main">
              {error.message}
            </Typography>
          </Box>
        )}

        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={reset}
          >
            Try Again
          </Button>
          <Button
            variant="contained"
            startIcon={<Home />}
            href="/dashboard"
          >
            Dashboard
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
