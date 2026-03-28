'use client';

import {
  Box, Card, CardContent, Typography, Stack, Chip, Avatar,
  Stepper, Step, StepLabel, StepContent, IconButton,
  alpha, useTheme,
} from '@mui/material';
import { Timeline, MoreVert, Schedule, CheckCircle, Engineering } from '@mui/icons-material';
import { PageHeader, StatusChip, SectionCard } from '@/components/ui';

const trackingItems = [
  {
    id: '1', title: 'Automated conveyor belt alignment sensor',
    status: 'IN_IMPLEMENTATION', dept: 'Production', assignee: 'David M.',
    progress: 65, estimatedCompletion: 'Jul 20',
    steps: [
      { label: 'Procurement approved', done: true, date: 'Jun 5' },
      { label: 'Parts ordered', done: true, date: 'Jun 10' },
      { label: 'Installation scheduled', done: true, date: 'Jun 25' },
      { label: 'Installation in progress', done: false, date: 'Jul 8' },
      { label: 'Testing & validation', done: false, date: '' },
      { label: 'Go live', done: false, date: '' },
    ],
  },
  {
    id: '2', title: 'LED lighting upgrade warehouse zone B',
    status: 'IN_IMPLEMENTATION', dept: 'Warehouse', assignee: 'Sarah K.',
    progress: 85, estimatedCompletion: 'Jul 10',
    steps: [
      { label: 'Lighting audit completed', done: true, date: 'May 20' },
      { label: 'LED fixtures ordered', done: true, date: 'Jun 1' },
      { label: 'Electrical work', done: true, date: 'Jun 20' },
      { label: 'Fixture installation', done: true, date: 'Jul 1' },
      { label: 'Final inspection', done: false, date: 'Jul 8' },
    ],
  },
  {
    id: '3', title: 'Compressed air leak detection system',
    status: 'APPROVED', dept: 'Maintenance', assignee: 'Lisa T.',
    progress: 10, estimatedCompletion: 'Aug 15',
    steps: [
      { label: 'Vendor selection', done: true, date: 'Jul 1' },
      { label: 'Budget approval', done: false, date: '' },
      { label: 'Equipment procurement', done: false, date: '' },
      { label: 'System installation', done: false, date: '' },
    ],
  },
];

export default function TrackingPage() {
  const theme = useTheme();

  return (
    <Box>
      <PageHeader title="Implementation Tracking" subtitle="Monitor idea implementation from approval to completion" />

      <Stack spacing={2.5}>
        {trackingItems.map((item) => {
          const activeStep = item.steps.findIndex((s) => !s.done);

          return (
            <Card key={item.id} sx={{
              '&:hover': { borderColor: theme.palette.primary.main },
              transition: 'border-color 0.2s',
            }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Box>
                    <Stack direction="row" alignItems="center" spacing={1.5} mb={0.5}>
                      <Typography variant="h6" fontWeight={700}>{item.title}</Typography>
                      <StatusChip status={item.status} />
                    </Stack>
                    <Stack direction="row" spacing={2}>
                      <Chip label={item.dept} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <Avatar sx={{ width: 20, height: 20, fontSize: '0.6rem', bgcolor: theme.palette.primary.main }}>
                          {item.assignee.charAt(0)}
                        </Avatar>
                        <Typography variant="caption" color="text.secondary">{item.assignee}</Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <Schedule sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary">Est. {item.estimatedCompletion}</Typography>
                      </Stack>
                    </Stack>
                  </Box>
                  <Stack alignItems="flex-end">
                    <Typography variant="h4" fontWeight={800} color="primary.main">{item.progress}%</Typography>
                    <Typography variant="caption" color="text.secondary">complete</Typography>
                  </Stack>
                </Stack>

                <Stepper activeStep={activeStep} alternativeLabel sx={{ mt: 2 }}>
                  {item.steps.map((step) => (
                    <Step key={step.label} completed={step.done}>
                      <StepLabel>
                        <Typography variant="caption" fontWeight={step.done ? 600 : 400}>{step.label}</Typography>
                        {step.date && (
                          <Typography variant="caption" color="text.secondary" display="block">{step.date}</Typography>
                        )}
                      </StepLabel>
                    </Step>
                  ))}
                </Stepper>
              </CardContent>
            </Card>
          );
        })}
      </Stack>
    </Box>
  );
}
