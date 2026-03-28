'use client';

import { Grid, Box, Typography, Stack, Chip, Avatar, LinearProgress, alpha, useTheme } from '@mui/material';
import { Lightbulb, CheckCircle, TrendingUp, People, AttachMoney, Campaign } from '@mui/icons-material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart,
} from 'recharts';
import { PageHeader, StatCard, SectionCard, StatusChip } from '@/components/ui';

// ─── Mock Data ───────────────────────────────────────────────

const ideasOverTime = [
  { month: 'Jan', ideas: 12, savings: 4200 },
  { month: 'Feb', ideas: 19, savings: 6800 },
  { month: 'Mar', ideas: 15, savings: 5100 },
  { month: 'Apr', ideas: 28, savings: 11200 },
  { month: 'May', ideas: 24, savings: 9600 },
  { month: 'Jun', ideas: 31, savings: 14500 },
];

const ideasByDepartment = [
  { name: 'Production', value: 42, color: '#3B82F6' },
  { name: 'Warehouse', value: 28, color: '#8B5CF6' },
  { name: 'Packaging', value: 18, color: '#F59E0B' },
  { name: 'Maintenance', value: 15, color: '#10B981' },
  { name: 'Quality', value: 12, color: '#EF4444' },
];

const ideasByStatus = [
  { status: 'SUBMITTED', count: 18 },
  { status: 'UNDER_REVIEW', count: 12 },
  { status: 'APPROVED', count: 24 },
  { status: 'IN_IMPLEMENTATION', count: 8 },
  { status: 'COMPLETED', count: 45 },
  { status: 'REJECTED', count: 6 },
];

const recentIdeas = [
  { id: '1', title: 'Automated conveyor belt alignment sensor', status: 'APPROVED', author: 'David M.', dept: 'Production', date: '2h ago' },
  { id: '2', title: 'LED lighting upgrade in warehouse zone B', status: 'UNDER_REVIEW', author: 'Sarah K.', dept: 'Warehouse', date: '5h ago' },
  { id: '3', title: 'Reusable packaging insert design', status: 'SUBMITTED', author: 'Mike R.', dept: 'Packaging', date: '1d ago' },
  { id: '4', title: 'Predictive maintenance schedule for CNC #4', status: 'IN_IMPLEMENTATION', author: 'Lisa T.', dept: 'Maintenance', date: '2d ago' },
  { id: '5', title: 'Batch quality sampling optimization', status: 'COMPLETED', author: 'John P.', dept: 'Quality', date: '3d ago' },
];

const topContributors = [
  { name: 'David M.', ideas: 14, savings: 28400, dept: 'Production' },
  { name: 'Sarah K.', ideas: 11, savings: 22100, dept: 'Warehouse' },
  { name: 'Mike R.', ideas: 9, savings: 18600, dept: 'Packaging' },
  { name: 'Lisa T.', ideas: 8, savings: 16200, dept: 'Maintenance' },
];

const activeCampaigns = [
  { title: 'Reduce Energy Consumption', progress: 68, target: 20, current: 14, endDate: 'Jul 15' },
  { title: 'Zero Waste Initiative', progress: 45, target: 15, current: 7, endDate: 'Aug 30' },
];

// ─── Component ───────────────────────────────────────────────

export default function DashboardPage() {
  const theme = useTheme();

  return (
    <Box>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back — here's your factory's innovation overview"
      />

      {/* ── KPI Cards ────────────────────────────────────── */}
      <Grid container spacing={2.5} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Ideas"
            value="113"
            icon={<Lightbulb />}
            trend={{ value: 18, label: 'vs last month' }}
            color={theme.palette.primary.main}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Approved"
            value="67"
            icon={<CheckCircle />}
            trend={{ value: 12, label: 'vs last month' }}
            color={theme.palette.success.main}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Est. Savings"
            value="$51,400"
            icon={<AttachMoney />}
            trend={{ value: 24, label: 'vs last month' }}
            color={theme.palette.warning.main}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Innovators"
            value="48"
            subtitle="of 62 employees"
            icon={<People />}
            color={theme.palette.info.main}
          />
        </Grid>
      </Grid>

      {/* ── Charts Row ───────────────────────────────────── */}
      <Grid container spacing={2.5} mb={3}>
        {/* Ideas Over Time */}
        <Grid item xs={12} md={8}>
          <SectionCard title="Ideas & Savings Trend" tooltip="Monthly ideas submitted and estimated savings generated">
            <Box sx={{ height: 300 }}>
              <ResponsiveContainer>
                <AreaChart data={ideasOverTime}>
                  <defs>
                    <linearGradient id="colorIdeas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.2} />
                      <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={theme.palette.success.main} stopOpacity={0.2} />
                      <stop offset="95%" stopColor={theme.palette.success.main} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke={theme.palette.text.secondary} />
                  <YAxis yAxisId="left" tick={{ fontSize: 12 }} stroke={theme.palette.text.secondary} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} stroke={theme.palette.text.secondary} />
                  <RechartsTooltip
                    contentStyle={{
                      background: theme.palette.background.paper,
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 12,
                      fontSize: 13,
                    }}
                  />
                  <Area yAxisId="left" type="monotone" dataKey="ideas" stroke={theme.palette.primary.main} fill="url(#colorIdeas)" strokeWidth={2.5} name="Ideas" />
                  <Area yAxisId="right" type="monotone" dataKey="savings" stroke={theme.palette.success.main} fill="url(#colorSavings)" strokeWidth={2.5} name="Savings ($)" />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </SectionCard>
        </Grid>

        {/* Ideas by Department */}
        <Grid item xs={12} md={4}>
          <SectionCard title="By Department" tooltip="Distribution of ideas across factory departments">
            <Box sx={{ height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={ideasByDepartment}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {ideasByDepartment.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    contentStyle={{
                      background: theme.palette.background.paper,
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 8,
                      fontSize: 13,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <Stack spacing={0.8} width="100%">
                {ideasByDepartment.map((d) => (
                  <Stack key={d.name} direction="row" alignItems="center" justifyContent="space-between">
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: d.color }} />
                      <Typography variant="caption" fontWeight={500}>{d.name}</Typography>
                    </Stack>
                    <Typography variant="caption" fontWeight={600}>{d.value}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Box>
          </SectionCard>
        </Grid>
      </Grid>

      {/* ── Status + Recent + Top ────────────────────────── */}
      <Grid container spacing={2.5} mb={3}>
        {/* Status Breakdown */}
        <Grid item xs={12} md={4}>
          <SectionCard title="Idea Pipeline" tooltip="Current distribution of ideas across statuses">
            <Stack spacing={1.5}>
              {ideasByStatus.map((item) => (
                <Stack key={item.status} direction="row" alignItems="center" justifyContent="space-between">
                  <StatusChip status={item.status} />
                  <Stack direction="row" alignItems="center" spacing={1.5} sx={{ flex: 1, ml: 2 }}>
                    <LinearProgress
                      variant="determinate"
                      value={(item.count / 113) * 100}
                      sx={{
                        flex: 1,
                        height: 6,
                        borderRadius: 3,
                        bgcolor: alpha(theme.palette.text.primary, 0.06),
                      }}
                    />
                    <Typography variant="caption" fontWeight={600} sx={{ minWidth: 24, textAlign: 'right' }}>
                      {item.count}
                    </Typography>
                  </Stack>
                </Stack>
              ))}
            </Stack>
          </SectionCard>
        </Grid>

        {/* Recent Ideas */}
        <Grid item xs={12} md={4}>
          <SectionCard title="Recent Ideas" tooltip="Latest submitted ideas">
            <Stack spacing={2}>
              {recentIdeas.map((idea) => (
                <Stack key={idea.id} spacing={0.5}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Typography variant="body2" fontWeight={600} sx={{ flex: 1, mr: 1 }} noWrap>
                      {idea.title}
                    </Typography>
                    <StatusChip status={idea.status} size="small" />
                  </Stack>
                  <Stack direction="row" spacing={1}>
                    <Typography variant="caption" color="text.secondary">{idea.author}</Typography>
                    <Typography variant="caption" color="text.secondary">·</Typography>
                    <Typography variant="caption" color="text.secondary">{idea.dept}</Typography>
                    <Typography variant="caption" color="text.secondary">·</Typography>
                    <Typography variant="caption" color="text.secondary">{idea.date}</Typography>
                  </Stack>
                </Stack>
              ))}
            </Stack>
          </SectionCard>
        </Grid>

        {/* Top Contributors + Campaigns */}
        <Grid item xs={12} md={4}>
          <Stack spacing={2.5}>
            <SectionCard title="Top Innovators" tooltip="Employees ranked by impact">
              <Stack spacing={1.5}>
                {topContributors.map((c, i) => (
                  <Stack key={c.name} direction="row" alignItems="center" spacing={1.5}>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        bgcolor: i === 0 ? '#F59E0B' : i === 1 ? '#94A3B8' : i === 2 ? '#CD7F32' : theme.palette.primary.main,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                      }}
                    >
                      {i + 1}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" fontWeight={600}>{c.name}</Typography>
                      <Typography variant="caption" color="text.secondary">{c.dept} · {c.ideas} ideas</Typography>
                    </Box>
                    <Typography variant="body2" fontWeight={700} color="success.main">
                      ${c.savings.toLocaleString()}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </SectionCard>

            <SectionCard title="Active Campaigns" tooltip="Currently running innovation campaigns">
              <Stack spacing={2}>
                {activeCampaigns.map((c) => (
                  <Box key={c.title}>
                    <Stack direction="row" justifyContent="space-between" mb={0.5}>
                      <Typography variant="body2" fontWeight={600}>{c.title}</Typography>
                      <Chip
                        label={`${c.current}/${c.target}`}
                        size="small"
                        sx={{ height: 22, fontSize: '0.7rem', fontWeight: 600 }}
                      />
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={c.progress}
                      sx={{ height: 6, borderRadius: 3, mb: 0.5 }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      Ends {c.endDate}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </SectionCard>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
