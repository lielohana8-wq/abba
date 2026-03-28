'use client';

import { type ReactNode } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  Button,
  Tooltip,
  IconButton,
  alpha,
  useTheme,
} from '@mui/material';
import { HelpOutline, TrendingUp, TrendingDown, TrendingFlat, Add } from '@mui/icons-material';
import { IDEA_STATUS_CONFIG } from '@/config/navigation';

// ─── Status Chip ─────────────────────────────────────────────

interface StatusChipProps {
  status: string;
  size?: 'small' | 'medium';
}

export function StatusChip({ status, size = 'small' }: StatusChipProps) {
  const config = IDEA_STATUS_CONFIG[status];
  if (!config) return null;

  return (
    <Chip
      label={config.label}
      size={size}
      sx={{
        bgcolor: config.bgColor,
        color: config.color,
        fontWeight: 600,
        fontSize: '0.75rem',
        border: `1px solid ${alpha(config.color, 0.2)}`,
      }}
    />
  );
}

// ─── Stat Card ───────────────────────────────────────────────

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  trend?: { value: number; label: string };
  color?: string;
}

export function StatCard({ title, value, subtitle, icon, trend, color }: StatCardProps) {
  const theme = useTheme();
  const accentColor = color ?? theme.palette.primary.main;

  const TrendIcon =
    trend && trend.value > 0
      ? TrendingUp
      : trend && trend.value < 0
        ? TrendingDown
        : TrendingFlat;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="body2" color="text.secondary" fontWeight={500} mb={0.5}>
              {title}
            </Typography>
            <Typography variant="h3" fontWeight={700} color="text.primary">
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary" mt={0.5}>
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              p: 1.2,
              borderRadius: 2.5,
              bgcolor: alpha(accentColor, 0.1),
              color: accentColor,
              display: 'flex',
            }}
          >
            {icon}
          </Box>
        </Stack>

        {trend && (
          <Stack direction="row" alignItems="center" spacing={0.5} mt={2}>
            <Chip
              icon={<TrendIcon sx={{ fontSize: 14 }} />}
              label={`${trend.value > 0 ? '+' : ''}${trend.value}%`}
              size="small"
              sx={{
                height: 24,
                fontSize: '0.7rem',
                fontWeight: 600,
                bgcolor: alpha(trend.value >= 0 ? theme.palette.success.main : theme.palette.error.main, 0.1),
                color: trend.value >= 0 ? theme.palette.success.main : theme.palette.error.main,
              }}
            />
            <Typography variant="caption" color="text.secondary">
              {trend.label}
            </Typography>
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Page Header ─────────────────────────────────────────────

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: { label: string; onClick: () => void; icon?: ReactNode };
  children?: ReactNode;
}

export function PageHeader({ title, subtitle, action, children }: PageHeaderProps) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      justifyContent="space-between"
      alignItems={{ sm: 'center' }}
      spacing={2}
      mb={3}
    >
      <Box>
        <Typography variant="h4" fontWeight={700}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            {subtitle}
          </Typography>
        )}
      </Box>
      <Stack direction="row" spacing={1.5} alignItems="center">
        {children}
        {action && (
          <Button
            variant="contained"
            startIcon={action.icon ?? <Add />}
            onClick={action.onClick}
          >
            {action.label}
          </Button>
        )}
      </Stack>
    </Stack>
  );
}

// ─── Empty State ─────────────────────────────────────────────

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  const theme = useTheme();

  return (
    <Stack alignItems="center" justifyContent="center" spacing={2} sx={{ py: 8 }}>
      <Box
        sx={{
          p: 3,
          borderRadius: '50%',
          bgcolor: alpha(theme.palette.primary.main, 0.08),
          color: theme.palette.primary.main,
        }}
      >
        {icon}
      </Box>
      <Typography variant="h6" fontWeight={600}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" textAlign="center" maxWidth={400}>
        {description}
      </Typography>
      {action && (
        <Button variant="contained" onClick={action.onClick} sx={{ mt: 1 }}>
          {action.label}
        </Button>
      )}
    </Stack>
  );
}

// ─── Tooltip Help ────────────────────────────────────────────

interface TooltipHelpProps {
  text: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
}

export function TooltipHelp({ text, placement = 'top' }: TooltipHelpProps) {
  return (
    <Tooltip title={text} placement={placement}>
      <IconButton size="small" sx={{ ml: 0.5, opacity: 0.6 }}>
        <HelpOutline sx={{ fontSize: 16 }} />
      </IconButton>
    </Tooltip>
  );
}

// ─── Section Card ────────────────────────────────────────────

interface SectionCardProps {
  title: string;
  subtitle?: string;
  tooltip?: string;
  action?: ReactNode;
  children: ReactNode;
  noPadding?: boolean;
}

export function SectionCard({
  title,
  subtitle,
  tooltip,
  action,
  children,
  noPadding,
}: SectionCardProps) {
  return (
    <Card>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ px: 3, pt: 2.5, pb: noPadding ? 0 : 1 }}
      >
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <Typography variant="h6" fontWeight={600}>
            {title}
          </Typography>
          {tooltip && <TooltipHelp text={tooltip} />}
        </Stack>
        {action}
      </Stack>
      {subtitle && (
        <Typography variant="body2" color="text.secondary" sx={{ px: 3, pb: 1 }}>
          {subtitle}
        </Typography>
      )}
      <Box sx={{ p: noPadding ? 0 : 3, pt: noPadding ? 0 : 1 }}>{children}</Box>
    </Card>
  );
}
