'use client';

import { useState } from 'react';
import {
  Box, Grid, Typography, Stack, Card, CardContent, Button, Chip,
  Divider, alpha, useTheme, LinearProgress, List, ListItem, ListItemIcon,
  ListItemText, Dialog, DialogTitle, DialogContent, DialogActions,
  IconButton,
} from '@mui/material';
import {
  CheckCircle, CreditCard, CalendarMonth, TrendingUp, Star, Close,
  RocketLaunch, Diamond,
} from '@mui/icons-material';
import { PageHeader, SectionCard } from '@/components/ui';
import { SUBSCRIPTION_TIERS } from '@/config/navigation';

const currentPlan = {
  tier: 'ADVANCED',
  status: 'ACTIVE',
  monthlyPrice: 500,
  startDate: '2024-01-15',
  endDate: '2025-01-15',
  autoRenew: true,
  daysRemaining: 195,
  totalDays: 365,
};

const invoices = [
  { id: 'INV-006', date: '2024-06-01', amount: 500, status: 'Paid' },
  { id: 'INV-005', date: '2024-05-01', amount: 500, status: 'Paid' },
  { id: 'INV-004', date: '2024-04-01', amount: 500, status: 'Paid' },
  { id: 'INV-003', date: '2024-03-01', amount: 500, status: 'Paid' },
  { id: 'INV-002', date: '2024-02-01', amount: 300, status: 'Paid' },
  { id: 'INV-001', date: '2024-01-15', amount: 300, status: 'Paid' },
];

const tierIcons: Record<string, React.ReactNode> = {
  BASIC: <Star />,
  ADVANCED: <RocketLaunch />,
  PREMIUM: <Diamond />,
};

const tierGradients: Record<string, string> = {
  BASIC: 'linear-gradient(135deg, #64748B, #475569)',
  ADVANCED: 'linear-gradient(135deg, #3B82F6, #2563EB)',
  PREMIUM: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
};

export default function SubscriptionPage() {
  const theme = useTheme();
  const [upgradeDialog, setUpgradeDialog] = useState<string | null>(null);

  const usagePercent = ((currentPlan.totalDays - currentPlan.daysRemaining) / currentPlan.totalDays) * 100;

  return (
    <Box>
      <PageHeader title="Subscription" subtitle="Manage your plan, billing, and payment details" />

      {/* Current Plan Card */}
      <Card
        sx={{
          mb: 3,
          background: tierGradients[currentPlan.tier],
          color: '#fff',
          borderRadius: 4,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: -40,
            right: -40,
            width: 200,
            height: 200,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.08)',
          }}
        />
        <CardContent sx={{ p: 4, position: 'relative' }}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ md: 'center' }} spacing={3}>
            <Box>
              <Stack direction="row" alignItems="center" spacing={1.5} mb={1}>
                {tierIcons[currentPlan.tier]}
                <Typography variant="h4" fontWeight={800}>
                  {SUBSCRIPTION_TIERS.find((t) => t.tier === currentPlan.tier)?.name} Plan
                </Typography>
                <Chip
                  label={currentPlan.status}
                  size="small"
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', fontWeight: 700, fontSize: '0.7rem' }}
                />
              </Stack>
              <Typography variant="body1" sx={{ opacity: 0.85 }}>
                ${currentPlan.monthlyPrice}/month · {currentPlan.daysRemaining} days remaining
              </Typography>
            </Box>
            <Box sx={{ minWidth: 220 }}>
              <Stack direction="row" justifyContent="space-between" mb={0.5}>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>Billing period</Typography>
                <Typography variant="caption" fontWeight={600}>{Math.round(usagePercent)}%</Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={usagePercent}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  bgcolor: 'rgba(255,255,255,0.15)',
                  '& .MuiLinearProgress-bar': { bgcolor: '#fff', borderRadius: 4 },
                }}
              />
              <Stack direction="row" justifyContent="space-between" mt={0.5}>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                  {new Date(currentPlan.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                  {new Date(currentPlan.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      {/* Pricing Cards */}
      <Typography variant="h6" fontWeight={700} mb={2}>Available Plans</Typography>
      <Grid container spacing={2.5} mb={4}>
        {SUBSCRIPTION_TIERS.map((plan) => {
          const isCurrent = plan.tier === currentPlan.tier;
          const isUpgrade = plan.price > currentPlan.monthlyPrice;

          return (
            <Grid key={plan.tier} item xs={12} md={4}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: 4,
                  border: isCurrent ? `2px solid ${theme.palette.primary.main}` : undefined,
                  position: 'relative',
                }}
              >
                {isCurrent && (
                  <Chip
                    label="Current Plan"
                    color="primary"
                    size="small"
                    sx={{ position: 'absolute', top: 16, right: 16, fontWeight: 700, fontSize: '0.7rem' }}
                  />
                )}
                <CardContent sx={{ p: 3.5 }}>
                  <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                    <Box sx={{ color: isCurrent ? theme.palette.primary.main : 'text.secondary' }}>
                      {tierIcons[plan.tier]}
                    </Box>
                    <Typography variant="h6" fontWeight={700}>{plan.name}</Typography>
                  </Stack>

                  <Stack direction="row" alignItems="baseline" spacing={0.5} mb={3}>
                    <Typography variant="h3" fontWeight={800}>${plan.price}</Typography>
                    <Typography variant="body2" color="text.secondary">/month</Typography>
                  </Stack>

                  <List dense disablePadding>
                    {plan.features.map((feature) => (
                      <ListItem key={feature} disableGutters sx={{ py: 0.4 }}>
                        <ListItemIcon sx={{ minWidth: 28 }}>
                          <CheckCircle sx={{ fontSize: 16, color: theme.palette.success.main }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={feature}
                          primaryTypographyProps={{ fontSize: '0.8rem' }}
                        />
                      </ListItem>
                    ))}
                  </List>

                  <Box mt={3}>
                    {isCurrent ? (
                      <Button variant="outlined" fullWidth disabled>Current Plan</Button>
                    ) : isUpgrade ? (
                      <Button variant="contained" fullWidth onClick={() => setUpgradeDialog(plan.tier)}>
                        Upgrade
                      </Button>
                    ) : (
                      <Button variant="outlined" fullWidth>Downgrade</Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Invoices */}
      <SectionCard title="Billing History" noPadding>
        <Box sx={{ overflowX: 'auto' }}>
          <Box
            component="table"
            sx={{
              width: '100%',
              borderCollapse: 'collapse',
              '& th, & td': { px: 3, py: 1.5, textAlign: 'left' },
              '& th': { bgcolor: alpha(theme.palette.text.primary, 0.03), fontWeight: 600, fontSize: '0.78rem', color: 'text.secondary' },
              '& td': { fontSize: '0.85rem', borderTop: `1px solid ${theme.palette.divider}` },
            }}
          >
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td><Typography variant="body2" fontFamily="monospace" fontWeight={600}>{inv.id}</Typography></td>
                  <td>{new Date(inv.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                  <td><Typography fontWeight={600}>${inv.amount}</Typography></td>
                  <td>
                    <Chip
                      label={inv.status}
                      size="small"
                      sx={{
                        bgcolor: alpha('#10B981', 0.1),
                        color: '#10B981',
                        fontWeight: 600,
                        fontSize: '0.7rem',
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </Box>
        </Box>
      </SectionCard>

      {/* Upgrade Dialog */}
      <Dialog open={!!upgradeDialog} onClose={() => setUpgradeDialog(null)} maxWidth="xs" fullWidth>
        <DialogTitle>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" fontWeight={700}>Confirm Upgrade</Typography>
            <IconButton onClick={() => setUpgradeDialog(null)} size="small"><Close fontSize="small" /></IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            You are about to upgrade to the{' '}
            <strong>{SUBSCRIPTION_TIERS.find((t) => t.tier === upgradeDialog)?.name}</strong> plan at{' '}
            <strong>${SUBSCRIPTION_TIERS.find((t) => t.tier === upgradeDialog)?.price}/month</strong>.
            The change will take effect immediately and you will be charged a prorated amount.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={() => setUpgradeDialog(null)}>Cancel</Button>
          <Button variant="contained" onClick={() => setUpgradeDialog(null)}>Confirm Upgrade</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
