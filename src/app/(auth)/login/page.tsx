'use client';

import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  alpha,
  useTheme,
  Fade,
  CircularProgress,
} from '@mui/material';
import { Lightbulb, PhoneAndroid, Lock, ArrowForward } from '@mui/icons-material';

export default function LoginPage() {
  const theme = useTheme();
  const [step, setStep] = useState<'phone' | 'verify'>('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendCode = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setStep('verify');
  };

  const handleVerify = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    window.location.href = '/dashboard';
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `
          radial-gradient(ellipse at 20% 50%, ${alpha(theme.palette.primary.main, 0.08)} 0%, transparent 50%),
          radial-gradient(ellipse at 80% 20%, ${alpha(theme.palette.secondary.main, 0.06)} 0%, transparent 50%),
          ${theme.palette.background.default}
        `,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Pattern */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 1px 1px, ${alpha(theme.palette.text.primary, 0.03)} 1px, transparent 0)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <Fade in timeout={600}>
        <Card
          sx={{
            maxWidth: 440,
            width: '100%',
            mx: 2,
            borderRadius: 4,
            boxShadow: `0 20px 60px ${alpha(theme.palette.common.black, 0.08)}`,
            border: `1px solid ${theme.palette.divider}`,
            position: 'relative',
            overflow: 'visible',
          }}
        >
          {/* Top accent */}
          <Box
            sx={{
              height: 4,
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              borderRadius: '16px 16px 0 0',
            }}
          />

          <CardContent sx={{ p: 5 }}>
            {/* Logo */}
            <Stack alignItems="center" spacing={2} mb={4}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 3,
                  bgcolor: theme.palette.primary.main,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.3)}`,
                }}
              >
                <Lightbulb sx={{ color: '#fff', fontSize: 30 }} />
              </Box>
              <Box textAlign="center">
                <Typography variant="h5" fontWeight={700}>
                  Factory Innovation Hub
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={0.5}>
                  Sign in to manage your factory&apos;s innovation
                </Typography>
              </Box>
            </Stack>

            {step === 'phone' ? (
              <Fade in key="phone">
                <Stack spacing={3}>
                  <TextField
                    label="Phone Number"
                    placeholder="+1 (555) 000-0000"
                    fullWidth
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    InputProps={{
                      startAdornment: <PhoneAndroid sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />,
                    }}
                  />
                  <Button
                    variant="contained"
                    size="large"
                    fullWidth
                    onClick={handleSendCode}
                    disabled={phone.length < 8 || loading}
                    endIcon={loading ? <CircularProgress size={18} color="inherit" /> : <ArrowForward />}
                    sx={{ py: 1.4, borderRadius: 2.5 }}
                  >
                    {loading ? 'Sending…' : 'Send Verification Code'}
                  </Button>
                  <Typography variant="caption" color="text.secondary" textAlign="center">
                    We&apos;ll send a one-time code to verify your identity.
                  </Typography>
                </Stack>
              </Fade>
            ) : (
              <Fade in key="verify">
                <Stack spacing={3}>
                  <Typography variant="body2" color="text.secondary" textAlign="center">
                    Enter the 6-digit code sent to <strong>{phone}</strong>
                  </Typography>
                  <TextField
                    label="Verification Code"
                    placeholder="000000"
                    fullWidth
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    inputProps={{ maxLength: 6, style: { letterSpacing: '0.5em', textAlign: 'center', fontSize: '1.3rem' } }}
                    InputProps={{
                      startAdornment: <Lock sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />,
                    }}
                  />
                  <Button
                    variant="contained"
                    size="large"
                    fullWidth
                    onClick={handleVerify}
                    disabled={code.length !== 6 || loading}
                    endIcon={loading ? <CircularProgress size={18} color="inherit" /> : <ArrowForward />}
                    sx={{ py: 1.4, borderRadius: 2.5 }}
                  >
                    {loading ? 'Verifying…' : 'Sign In'}
                  </Button>
                  <Button
                    variant="text"
                    size="small"
                    onClick={() => { setStep('phone'); setCode(''); }}
                    sx={{ alignSelf: 'center' }}
                  >
                    Change phone number
                  </Button>
                </Stack>
              </Fade>
            )}
          </CardContent>
        </Card>
      </Fade>
    </Box>
  );
}
