'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Box, Typography, Stack, Button, Paper, Fade, Backdrop, alpha, useTheme,
  IconButton, LinearProgress,
} from '@mui/material';
import { Close, ChevronLeft, ChevronRight, RocketLaunch } from '@mui/icons-material';

interface Step {
  title: string;
  content: string;
  highlight: string; // CSS selector or data-tour attribute
  placement: 'top' | 'bottom' | 'left' | 'right';
}

const WALKTHROUGH_STEPS: Step[] = [
  {
    title: 'Welcome to Factory Innovation Hub!',
    content: "Let's take a quick tour so you know where everything is. This will only take a minute.",
    highlight: '[data-tour="sidebar"]',
    placement: 'right',
  },
  {
    title: 'Your Dashboard',
    content: 'This is your innovation overview — see KPIs, recent ideas, trends, and active campaigns at a glance.',
    highlight: '[data-tour="dashboard"]',
    placement: 'bottom',
  },
  {
    title: 'Submit an Idea',
    content: 'Got an improvement idea? Click here to submit it. Add a title, description, and optionally photos or videos.',
    highlight: '[data-tour="submit-idea"]',
    placement: 'bottom',
  },
  {
    title: 'Track Your Ideas',
    content: 'All submitted ideas appear here. Filter by status, department, or campaign. See where each idea is in the pipeline.',
    highlight: '[data-tour="ideas-list"]',
    placement: 'bottom',
  },
  {
    title: 'Innovation Leaderboard',
    content: "You're ranked by number of ideas, approval rate, and financial impact. Aim for the top!",
    highlight: '[data-tour="leaderboard"]',
    placement: 'right',
  },
  {
    title: "You're All Set!",
    content: 'Start contributing ideas to make your factory better. Every idea counts!',
    highlight: '',
    placement: 'bottom',
  },
];

const STORAGE_KEY = 'fi-walkthrough-completed';

export function Walkthrough() {
  const theme = useTheme();
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const completed = localStorage.getItem(STORAGE_KEY);
    if (!completed) {
      const timer = setTimeout(() => setActive(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const finish = useCallback(() => {
    setActive(false);
    localStorage.setItem(STORAGE_KEY, 'true');
  }, []);

  const next = () => {
    if (step < WALKTHROUGH_STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      finish();
    }
  };

  const prev = () => setStep((s) => Math.max(0, s - 1));

  const current = WALKTHROUGH_STEPS[step];
  const progress = ((step + 1) / WALKTHROUGH_STEPS.length) * 100;
  const isLast = step === WALKTHROUGH_STEPS.length - 1;

  if (!active) return null;

  return (
    <>
      <Backdrop open sx={{ zIndex: 9998, bgcolor: 'rgba(0,0,0,0.5)' }} />

      <Fade in>
        <Paper
          elevation={24}
          sx={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 9999,
            width: 440,
            maxWidth: '90vw',
            borderRadius: 4,
            overflow: 'hidden',
          }}
        >
          {/* Header gradient */}
          <Box
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              p: 3,
              color: '#fff',
              position: 'relative',
            }}
          >
            <IconButton
              onClick={finish}
              size="small"
              sx={{ position: 'absolute', top: 8, right: 8, color: 'rgba(255,255,255,0.7)' }}
            >
              <Close fontSize="small" />
            </IconButton>

            <Stack direction="row" alignItems="center" spacing={1} mb={1}>
              <RocketLaunch />
              <Typography variant="caption" fontWeight={600} sx={{ opacity: 0.9 }}>
                Step {step + 1} of {WALKTHROUGH_STEPS.length}
              </Typography>
            </Stack>
            <Typography variant="h5" fontWeight={700}>
              {current.title}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                mt: 2,
                height: 4,
                borderRadius: 2,
                bgcolor: 'rgba(255,255,255,0.15)',
                '& .MuiLinearProgress-bar': { bgcolor: '#fff', borderRadius: 2 },
              }}
            />
          </Box>

          {/* Content */}
          <Box sx={{ p: 3 }}>
            <Typography variant="body1" color="text.secondary" lineHeight={1.7}>
              {current.content}
            </Typography>
          </Box>

          {/* Actions */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ px: 3, pb: 3 }}
          >
            <Button
              onClick={finish}
              size="small"
              sx={{ color: 'text.secondary' }}
            >
              Skip Tour
            </Button>
            <Stack direction="row" spacing={1}>
              {step > 0 && (
                <Button
                  onClick={prev}
                  variant="outlined"
                  startIcon={<ChevronLeft />}
                  size="small"
                >
                  Back
                </Button>
              )}
              <Button
                onClick={next}
                variant="contained"
                endIcon={!isLast ? <ChevronRight /> : undefined}
                size="small"
              >
                {isLast ? "Let's Go!" : 'Next'}
              </Button>
            </Stack>
          </Stack>

          {/* Step indicators */}
          <Stack direction="row" justifyContent="center" spacing={0.5} pb={2}>
            {WALKTHROUGH_STEPS.map((_, i) => (
              <Box
                key={i}
                sx={{
                  width: i === step ? 20 : 6,
                  height: 6,
                  borderRadius: 3,
                  bgcolor: i === step ? theme.palette.primary.main : alpha(theme.palette.text.primary, 0.15),
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </Stack>
        </Paper>
      </Fade>
    </>
  );
}
