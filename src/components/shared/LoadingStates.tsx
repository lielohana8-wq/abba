'use client';

import { Box, CircularProgress, Typography, Stack, Button, alpha, useTheme } from '@mui/material';
import { ErrorOutline, Refresh } from '@mui/icons-material';

export function LoadingState({ message = 'Loading…' }: { message?: string }) {
  return (
    <Stack alignItems="center" justifyContent="center" sx={{ py: 10 }}>
      <CircularProgress size={40} thickness={3} />
      <Typography variant="body2" color="text.secondary" mt={2}>
        {message}
      </Typography>
    </Stack>
  );
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'Please try again or contact support.',
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  const theme = useTheme();

  return (
    <Stack alignItems="center" justifyContent="center" sx={{ py: 10 }}>
      <Box
        sx={{
          p: 2.5,
          borderRadius: '50%',
          bgcolor: alpha(theme.palette.error.main, 0.08),
          mb: 2,
        }}
      >
        <ErrorOutline sx={{ fontSize: 40, color: theme.palette.error.main }} />
      </Box>
      <Typography variant="h6" fontWeight={600}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" mt={0.5} mb={2} textAlign="center" maxWidth={400}>
        {message}
      </Typography>
      {onRetry && (
        <Button variant="outlined" startIcon={<Refresh />} onClick={onRetry}>
          Try Again
        </Button>
      )}
    </Stack>
  );
}

export function FullPageLoader() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: theme.palette.background.default,
        zIndex: 9999,
      }}
    >
      <Stack alignItems="center" spacing={2}>
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: 3,
            bgcolor: theme.palette.primary.main,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'pulse 1.5s ease-in-out infinite',
            '@keyframes pulse': {
              '0%, 100%': { transform: 'scale(1)', opacity: 1 },
              '50%': { transform: 'scale(0.95)', opacity: 0.8 },
            },
          }}
        >
          <Typography sx={{ color: '#fff', fontSize: 24 }}>💡</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" fontWeight={500}>
          Loading Factory Innovation Hub…
        </Typography>
      </Stack>
    </Box>
  );
}
