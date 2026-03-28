'use client';

import { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Stack, Chip, Button,
  LinearProgress, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, alpha, useTheme,
} from '@mui/material';
import { Campaign, Add, CalendarToday, Flag, Lightbulb } from '@mui/icons-material';
import { PageHeader, SectionCard } from '@/components/ui';

const mockCampaigns = [
  { id: '1', title: 'Reduce Energy Consumption', description: 'Find ways to reduce energy usage across all departments by 15%', status: 'ACTIVE', startDate: 'Jun 1', endDate: 'Jul 15', target: 20, current: 14, tags: ['energy', 'sustainability'] },
  { id: '2', title: 'Zero Waste Initiative', description: 'Eliminate waste in packaging and production processes', status: 'ACTIVE', startDate: 'Jun 15', endDate: 'Aug 30', target: 15, current: 7, tags: ['waste', 'environment'] },
  { id: '3', title: 'Production Efficiency Sprint', description: 'Boost production line efficiency by 10% through innovation', status: 'COMPLETED', startDate: 'Apr 1', endDate: 'May 31', target: 25, current: 28, tags: ['efficiency', 'production'] },
  { id: '4', title: 'Safety Improvement Month', description: 'Submit ideas for improving workplace safety', status: 'DRAFT', startDate: 'Aug 1', endDate: 'Aug 31', target: 30, current: 0, tags: ['safety'] },
];

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  ACTIVE: { bg: '#ECFDF5', text: '#059669' },
  COMPLETED: { bg: '#EFF6FF', text: '#2563EB' },
  DRAFT: { bg: '#F1F5F9', text: '#64748B' },
  ARCHIVED: { bg: '#FEF2F2', text: '#DC2626' },
};

export default function CampaignsPage() {
  const theme = useTheme();
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Box>
      <PageHeader
        title="Innovation Campaigns"
        subtitle="Launch targeted campaigns to focus innovation efforts"
        action={{ label: 'New Campaign', onClick: () => setDialogOpen(true) }}
      />

      <Grid container spacing={2.5}>
        {mockCampaigns.map((c) => {
          const progress = c.target > 0 ? Math.min((c.current / c.target) * 100, 100) : 0;
          const statusColors = STATUS_COLORS[c.status] ?? STATUS_COLORS.DRAFT;

          return (
            <Grid item xs={12} sm={6} key={c.id}>
              <Card sx={{
                height: '100%',
                '&:hover': { borderColor: theme.palette.primary.main, transform: 'translateY(-2px)' },
                transition: 'all 0.2s',
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                    <Box sx={{ p: 1.2, borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.08) }}>
                      <Campaign sx={{ color: theme.palette.primary.main }} />
                    </Box>
                    <Chip
                      label={c.status.replace(/_/g, ' ')}
                      size="small"
                      sx={{ bgcolor: statusColors.bg, color: statusColors.text, fontWeight: 600 }}
                    />
                  </Stack>

                  <Typography variant="h6" fontWeight={700} mb={0.5}>{c.title}</Typography>
                  <Typography variant="body2" color="text.secondary" mb={2} sx={{
                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                  }}>
                    {c.description}
                  </Typography>

                  <Stack direction="row" spacing={1} mb={2}>
                    {c.tags.map((t) => (
                      <Chip key={t} label={t} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                    ))}
                  </Stack>

                  <Box mb={2}>
                    <Stack direction="row" justifyContent="space-between" mb={0.5}>
                      <Typography variant="caption" color="text.secondary">
                        <Lightbulb sx={{ fontSize: 14, mr: 0.3, verticalAlign: 'middle' }} />
                        {c.current}/{c.target} ideas
                      </Typography>
                      <Typography variant="caption" fontWeight={600}>{Math.round(progress)}%</Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={progress}
                      sx={{ height: 6, borderRadius: 3, bgcolor: alpha(theme.palette.primary.main, 0.08) }}
                      color={progress >= 100 ? 'success' : 'primary'}
                    />
                  </Box>

                  <Stack direction="row" spacing={2}>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <CalendarToday sx={{ fontSize: 14, color: 'text.secondary' }} />
                      <Typography variant="caption" color="text.secondary">{c.startDate} — {c.endDate}</Typography>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* New Campaign Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Create New Campaign</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            <TextField label="Campaign Title" fullWidth />
            <TextField label="Description" fullWidth multiline rows={3} />
            <Stack direction="row" spacing={2}>
              <TextField label="Start Date" type="date" fullWidth InputLabelProps={{ shrink: true }} />
              <TextField label="End Date" type="date" fullWidth InputLabelProps={{ shrink: true }} />
            </Stack>
            <TextField label="Target Ideas" type="number" fullWidth />
            <TextField label="Tags (comma separated)" fullWidth placeholder="energy, sustainability" />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setDialogOpen(false)}>Create Campaign</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
