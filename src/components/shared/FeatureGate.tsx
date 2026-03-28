'use client';

import { type ReactNode } from 'react';
import {
  Box, Typography, Stack, Button, Card, CardContent,
  alpha, useTheme,
} from '@mui/material';
import { Lock, Star } from '@mui/icons-material';
import { useAuthStore } from '@/store';
import { hasTierAccess, TIER_HIERARCHY } from '@/config/constants';
import type { SubscriptionTier, UserRole } from '@/types';

interface FeatureGateProps {
  /** Minimum subscription tier required */
  requiredTier?: SubscriptionTier;
  /** Minimum role required */
  requiredRole?: UserRole;
  /** Content to render when access is granted */
  children: ReactNode;
  /** Style: 'block' shows a full card, 'inline' shows a small badge, 'hidden' renders nothing */
  fallbackStyle?: 'block' | 'inline' | 'hidden';
}

export function FeatureGate({
  requiredTier,
  requiredRole,
  children,
  fallbackStyle = 'block',
}: FeatureGateProps) {
  const theme = useTheme();
  const { subscription, user } = useAuthStore();

  // Check tier access
  const hasTier = !requiredTier || (
    subscription?.status === 'ACTIVE' &&
    hasTierAccess(subscription.tier as SubscriptionTier, requiredTier)
  );

  // Check role access
  const hasRole = !requiredRole || (
    user?.role && hasMinRole(user.role as UserRole, requiredRole)
  );

  if (hasTier && hasRole) {
    return <>{children}</>;
  }

  if (fallbackStyle === 'hidden') {
    return null;
  }

  if (fallbackStyle === 'inline') {
    return (
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 0.5,
          px: 1.5,
          py: 0.5,
          borderRadius: 2,
          bgcolor: alpha(theme.palette.warning.main, 0.08),
          color: theme.palette.warning.main,
          fontSize: '0.75rem',
          fontWeight: 600,
        }}
      >
        <Lock sx={{ fontSize: 14 }} />
        {requiredTier} Plan
      </Box>
    );
  }

  // Block fallback
  return (
    <Card
      sx={{
        border: `1px dashed ${alpha(theme.palette.warning.main, 0.4)}`,
        bgcolor: alpha(theme.palette.warning.main, 0.02),
      }}
    >
      <CardContent sx={{ textAlign: 'center', py: 5 }}>
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            bgcolor: alpha(theme.palette.warning.main, 0.1),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 2,
          }}
        >
          <Lock sx={{ fontSize: 28, color: theme.palette.warning.main }} />
        </Box>
        <Typography variant="h6" fontWeight={700} mb={1}>
          Upgrade to Unlock
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3} maxWidth={360} mx="auto">
          This feature requires the {requiredTier} plan.
          Upgrade your subscription to access this and more premium features.
        </Typography>
        <Button
          variant="contained"
          startIcon={<Star />}
          href="/settings/subscription"
          sx={{
            background: `linear-gradient(135deg, ${theme.palette.warning.main}, ${theme.palette.warning.dark})`,
            '&:hover': {
              background: `linear-gradient(135deg, ${theme.palette.warning.dark}, ${theme.palette.warning.main})`,
            },
          }}
        >
          View Plans
        </Button>
      </CardContent>
    </Card>
  );
}

// Helper for role check (duplicated from constants to avoid circular deps)
function hasMinRole(userRole: UserRole, requiredRole: UserRole): boolean {
  const hierarchy: UserRole[] = ['SUPER_ADMIN' as UserRole, 'FACTORY_ADMIN' as UserRole, 'MANAGER' as UserRole, 'EMPLOYEE' as UserRole];
  return hierarchy.indexOf(userRole) <= hierarchy.indexOf(requiredRole);
}
