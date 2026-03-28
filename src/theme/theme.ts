'use client';

import { createTheme, type ThemeOptions } from '@mui/material/styles';

const baseThemeOptions: ThemeOptions = {
  typography: {
    fontFamily: '"DM Sans", "Segoe UI", sans-serif',
    h1: { fontWeight: 700, fontSize: '2.25rem', letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, fontSize: '1.875rem', letterSpacing: '-0.01em' },
    h3: { fontWeight: 600, fontSize: '1.5rem' },
    h4: { fontWeight: 600, fontSize: '1.25rem' },
    h5: { fontWeight: 600, fontSize: '1.1rem' },
    h6: { fontWeight: 600, fontSize: '1rem' },
    subtitle1: { fontWeight: 500, fontSize: '0.95rem' },
    subtitle2: { fontWeight: 500, fontSize: '0.85rem' },
    body1: { fontSize: '0.938rem', lineHeight: 1.65 },
    body2: { fontSize: '0.85rem', lineHeight: 1.6 },
    button: { fontWeight: 600, textTransform: 'none', letterSpacing: '0.01em' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '10px 22px',
          fontSize: '0.875rem',
        },
        containedPrimary: {
          '&:hover': { transform: 'translateY(-1px)', boxShadow: '0 4px 14px rgba(0,0,0,0.15)' },
          transition: 'all 0.2s ease',
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: '1px solid',
          transition: 'all 0.2s ease',
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', size: 'small' },
      styleOverrides: {
        root: { '& .MuiOutlinedInput-root': { borderRadius: 10 } },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 500 },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { borderRight: 'none' },
      },
    },
    MuiTooltip: {
      defaultProps: { arrow: true },
      styleOverrides: {
        tooltip: { borderRadius: 8, fontSize: '0.8rem', padding: '8px 14px' },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 20 },
      },
    },
  },
};

export const lightTheme = createTheme({
  ...baseThemeOptions,
  palette: {
    mode: 'light',
    primary: { main: '#2563EB', light: '#60A5FA', dark: '#1D4ED8', contrastText: '#fff' },
    secondary: { main: '#7C3AED', light: '#A78BFA', dark: '#5B21B6' },
    success: { main: '#059669', light: '#34D399', dark: '#047857' },
    warning: { main: '#D97706', light: '#FBBF24', dark: '#B45309' },
    error: { main: '#DC2626', light: '#F87171', dark: '#B91C1C' },
    info: { main: '#0891B2', light: '#22D3EE', dark: '#0E7490' },
    background: { default: '#F8FAFC', paper: '#FFFFFF' },
    text: { primary: '#0F172A', secondary: '#475569' },
    divider: '#E2E8F0',
  },
  components: {
    ...baseThemeOptions.components,
    MuiCard: {
      ...baseThemeOptions.components?.MuiCard,
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: '1px solid #E2E8F0',
          '&:hover': { borderColor: '#CBD5E1' },
        },
      },
    },
  },
});

export const darkTheme = createTheme({
  ...baseThemeOptions,
  palette: {
    mode: 'dark',
    primary: { main: '#3B82F6', light: '#60A5FA', dark: '#2563EB', contrastText: '#fff' },
    secondary: { main: '#8B5CF6', light: '#A78BFA', dark: '#7C3AED' },
    success: { main: '#10B981', light: '#34D399', dark: '#059669' },
    warning: { main: '#F59E0B', light: '#FBBF24', dark: '#D97706' },
    error: { main: '#EF4444', light: '#F87171', dark: '#DC2626' },
    info: { main: '#06B6D4', light: '#22D3EE', dark: '#0891B2' },
    background: { default: '#0B1120', paper: '#111827' },
    text: { primary: '#F1F5F9', secondary: '#94A3B8' },
    divider: '#1E293B',
  },
  components: {
    ...baseThemeOptions.components,
    MuiCard: {
      ...baseThemeOptions.components?.MuiCard,
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: '1px solid #1E293B',
          backgroundColor: '#111827',
          '&:hover': { borderColor: '#334155' },
        },
      },
    },
  },
});
