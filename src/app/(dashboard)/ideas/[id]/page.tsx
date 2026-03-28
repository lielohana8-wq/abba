'use client';

import { useRouter } from 'next/navigation';
import {
  Box, Grid, Card, CardContent, Typography, Stack, Chip, Button,
  Stepper, Step, StepLabel, Avatar, Divider, TextField, alpha, useTheme,
} from '@mui/material';
import { ArrowBack, Edit, AttachMoney, Schedule, Person, Category } from '@mui/icons-material';
import { PageHeader, StatusChip, SectionCard, TooltipHelp } from '@/components/ui';
import { IdeaStatus } from '@/types';

const STATUS_STEPS = ['SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'IN_IMPLEMENTATION', 'COMPLETED'];

const mockIdea = {
  id: 'idea-1',
  title: 'Automated conveyor belt alignment sensor',
  description: 'Install proximity sensors on the main conveyor belt system to automatically detect and correct alignment drift. This would reduce unplanned downtime by an estimated 40% and prevent product damage during transit between stations. The system uses infrared sensors connected to a PLC that adjusts the belt tension in real-time.',
  status: 'APPROVED',
  department: 'Production',
  departmentColor: '#3B82F6',
  author: { name: 'David M.', title: 'Production Engineer', avatar: 'D' },
  estimatedSavings: 12400,
  actualSavings: null,
  createdAt: 'March 12, 2024',
  reviewedAt: 'March 15, 2024',
  reviewedBy: 'Sarah K.',
  implementationNotes: 'Awaiting procurement approval for sensor units. Expected installation during Q3 maintenance window.',
  statusHistory: [
    { status: 'SUBMITTED', date: 'Mar 12', by: 'David M.', note: 'Initial submission' },
    { status: 'UNDER_REVIEW', date: 'Mar 13', by: 'Sarah K.', note: 'Assigned to engineering review' },
    { status: 'APPROVED', date: 'Mar 15', by: 'Sarah K.', note: 'Approved with high priority' },
  ],
  roi: { timeSaved: 8, materialSavings: 200, energySavings: 50, yearly: 12400 },
};

export default function IdeaDetailPage() {
  const theme = useTheme();
  const router = useRouter();
  const activeStep = STATUS_STEPS.indexOf(mockIdea.status);

  return (
    <Box>
      <Button startIcon={<ArrowBack />} onClick={() => router.back()} sx={{ mb: 2 }} variant="text">
        Back to Ideas
      </Button>

      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={3}>
        <Box>
          <Stack direction="row" alignItems="center" spacing={2} mb={1}>
            <Typography variant="h4" fontWeight={700}>{mockIdea.title}</Typography>
            <StatusChip status={mockIdea.status} size="medium" />
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center">
            <Chip label={mockIdea.department} size="small"
              sx={{ bgcolor: alpha(mockIdea.departmentColor, 0.1), color: mockIdea.departmentColor, fontWeight: 600 }}
            />
            <Typography variant="body2" color="text.secondary">Submitted {mockIdea.createdAt}</Typography>
          </Stack>
        </Box>
        <Button variant="outlined" startIcon={<Edit />}>Edit</Button>
      </Stack>

      {/* Status Stepper */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ py: 3 }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {STATUS_STEPS.map((label) => (
              <Step key={label}>
                <StepLabel>
                  <Typography variant="caption" fontWeight={600} sx={{ textTransform: 'capitalize' }}>
                    {label.replace(/_/g, ' ').toLowerCase()}
                  </Typography>
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </CardContent>
      </Card>

      <Grid container spacing={2.5}>
        {/* Main Content */}
        <Grid item xs={12} md={8}>
          <Stack spacing={2.5}>
            <SectionCard title="Description">
              <Typography variant="body1" color="text.secondary" lineHeight={1.8}>
                {mockIdea.description}
              </Typography>
            </SectionCard>

            <SectionCard title="Implementation Notes" tooltip="Progress notes from the implementation team">
              <Typography variant="body2" color="text.secondary">
                {mockIdea.implementationNotes}
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={3}
                placeholder="Add a note…"
                sx={{ mt: 2 }}
              />
              <Button variant="contained" size="small" sx={{ mt: 1.5 }}>
                Add Note
              </Button>
            </SectionCard>

            <SectionCard title="Status History" tooltip="Complete audit trail of this idea">
              <Stack spacing={2}>
                {mockIdea.statusHistory.map((entry, i) => (
                  <Stack key={i} direction="row" spacing={2} alignItems="flex-start">
                    <Box sx={{
                      width: 8, height: 8, borderRadius: '50%', mt: 0.8,
                      bgcolor: theme.palette.primary.main,
                    }} />
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <StatusChip status={entry.status} size="small" />
                        <Typography variant="caption" color="text.secondary">{entry.date}</Typography>
                        <Typography variant="caption" color="text.secondary">by {entry.by}</Typography>
                      </Stack>
                      <Typography variant="caption" color="text.secondary" mt={0.5}>
                        {entry.note}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </SectionCard>
          </Stack>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          <Stack spacing={2.5}>
            {/* Author */}
            <SectionCard title="Submitted By">
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ width: 44, height: 44, bgcolor: mockIdea.departmentColor, fontWeight: 600 }}>
                  {mockIdea.author.avatar}
                </Avatar>
                <Box>
                  <Typography variant="subtitle2" fontWeight={600}>{mockIdea.author.name}</Typography>
                  <Typography variant="caption" color="text.secondary">{mockIdea.author.title}</Typography>
                </Box>
              </Stack>
            </SectionCard>

            {/* ROI Summary */}
            <SectionCard title="ROI Estimate" tooltip="Calculated economic value of this idea">
              <Stack spacing={1.5}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">Time saved / week</Typography>
                  <Typography variant="body2" fontWeight={600}>{mockIdea.roi.timeSaved}h</Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">Material savings / mo</Typography>
                  <Typography variant="body2" fontWeight={600}>${mockIdea.roi.materialSavings}</Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">Energy savings / mo</Typography>
                  <Typography variant="body2" fontWeight={600}>${mockIdea.roi.energySavings}</Typography>
                </Stack>
                <Divider />
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="subtitle2" fontWeight={700}>Yearly Savings</Typography>
                  <Typography variant="subtitle2" fontWeight={700} color="success.main">
                    ${mockIdea.roi.yearly.toLocaleString()}
                  </Typography>
                </Stack>
              </Stack>
            </SectionCard>

            {/* Quick Actions */}
            <SectionCard title="Actions">
              <Stack spacing={1}>
                <Button variant="contained" fullWidth color="success">Approve</Button>
                <Button variant="outlined" fullWidth color="warning">Request Changes</Button>
                <Button variant="outlined" fullWidth color="error">Reject</Button>
              </Stack>
            </SectionCard>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
