'use client';

import { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Stack, ToggleButtonGroup, ToggleButton,
  alpha, useTheme,
} from '@mui/material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
} from 'recharts';
import { PageHeader, StatCard, SectionCard } from '@/components/ui';
import { TrendingUp, Timer, CheckCircle, Star } from '@mui/icons-material';

const monthlyData = [
  { month: 'Jan', submitted: 12, approved: 8, completed: 5, savings: 4200 },
  { month: 'Feb', submitted: 19, approved: 14, completed: 9, savings: 6800 },
  { month: 'Mar', submitted: 15, approved: 10, completed: 7, savings: 5100 },
  { month: 'Apr', submitted: 28, approved: 20, completed: 14, savings: 11200 },
  { month: 'May', submitted: 24, approved: 17, completed: 11, savings: 9600 },
  { month: 'Jun', submitted: 31, approved: 24, completed: 18, savings: 14500 },
];

const deptRadar = [
  { dept: 'Production', ideas: 42, savings: 85, efficiency: 72, participation: 90 },
  { dept: 'Warehouse', ideas: 28, savings: 60, efficiency: 58, participation: 75 },
  { dept: 'Packaging', ideas: 18, savings: 40, efficiency: 65, participation: 55 },
  { dept: 'Maintenance', ideas: 15, savings: 50, efficiency: 80, participation: 45 },
  { dept: 'Quality', ideas: 12, savings: 30, efficiency: 70, participation: 40 },
];

const savingsByCategory = [
  { name: 'Labor', value: 32000, color: '#3B82F6' },
  { name: 'Material', value: 18500, color: '#8B5CF6' },
  { name: 'Energy', value: 12400, color: '#10B981' },
  { name: 'Process', value: 8200, color: '#F59E0B' },
];

export default function AnalyticsPage() {
  const theme = useTheme();
  const [period, setPeriod] = useState('6m');

  return (
    <Box>
      <PageHeader title="Analytics" subtitle="Deep insights into your factory's innovation performance">
        <ToggleButtonGroup value={period} exclusive onChange={(_, v) => v && setPeriod(v)} size="small">
          <ToggleButton value="1m">1M</ToggleButton>
          <ToggleButton value="3m">3M</ToggleButton>
          <ToggleButton value="6m">6M</ToggleButton>
          <ToggleButton value="1y">1Y</ToggleButton>
        </ToggleButtonGroup>
      </PageHeader>

      {/* KPI Row */}
      <Grid container spacing={2.5} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Approval Rate" value="72%" icon={<CheckCircle />} trend={{ value: 5, label: 'vs last period' }} color="#10B981" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Avg. Review Time" value="2.4 days" icon={<Timer />} trend={{ value: -12, label: 'faster' }} color="#3B82F6" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Implementation Rate" value="58%" icon={<TrendingUp />} trend={{ value: 8, label: 'vs last period' }} color="#8B5CF6" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Participation Rate" value="77%" icon={<Star />} trend={{ value: 3, label: 'vs last period' }} color="#F59E0B" />
        </Grid>
      </Grid>

      <Grid container spacing={2.5} mb={3}>
        {/* Ideas Trend */}
        <Grid item xs={12} md={8}>
          <SectionCard title="Ideas Lifecycle Trend" tooltip="Monthly breakdown of idea statuses">
            <Box sx={{ height: 320 }}>
              <ResponsiveContainer>
                <BarChart data={monthlyData} barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <RechartsTooltip contentStyle={{ background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, borderRadius: 12 }} />
                  <Bar dataKey="submitted" fill="#3B82F6" name="Submitted" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="approved" fill="#10B981" name="Approved" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="completed" fill="#8B5CF6" name="Completed" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </SectionCard>
        </Grid>

        {/* Savings by Category */}
        <Grid item xs={12} md={4}>
          <SectionCard title="Savings by Category">
            <Box sx={{ height: 200, mb: 2 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={savingsByCategory} cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3} dataKey="value">
                    {savingsByCategory.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <RechartsTooltip formatter={(v: number) => `$${v.toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>
            </Box>
            <Stack spacing={1}>
              {savingsByCategory.map((c) => (
                <Stack key={c.name} direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 10, height: 10, borderRadius: 1, bgcolor: c.color }} />
                    <Typography variant="caption" fontWeight={500}>{c.name}</Typography>
                  </Stack>
                  <Typography variant="caption" fontWeight={700}>${c.value.toLocaleString()}</Typography>
                </Stack>
              ))}
            </Stack>
          </SectionCard>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        {/* Department Radar */}
        <Grid item xs={12} md={6}>
          <SectionCard title="Department Performance" tooltip="Multi-metric comparison across departments">
            <Box sx={{ height: 320 }}>
              <ResponsiveContainer>
                <RadarChart data={deptRadar}>
                  <PolarGrid stroke={theme.palette.divider} />
                  <PolarAngleAxis dataKey="dept" tick={{ fontSize: 11 }} />
                  <PolarRadiusAxis tick={{ fontSize: 10 }} />
                  <Radar name="Ideas" dataKey="ideas" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.15} />
                  <Radar name="Savings" dataKey="savings" stroke="#10B981" fill="#10B981" fillOpacity={0.15} />
                  <Radar name="Efficiency" dataKey="efficiency" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.15} />
                  <RechartsTooltip />
                </RadarChart>
              </ResponsiveContainer>
            </Box>
          </SectionCard>
        </Grid>

        {/* Cumulative Savings */}
        <Grid item xs={12} md={6}>
          <SectionCard title="Cumulative Savings" tooltip="Running total of realized and estimated savings">
            <Box sx={{ height: 320 }}>
              <ResponsiveContainer>
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                  <RechartsTooltip formatter={(v: number) => `$${v.toLocaleString()}`} contentStyle={{ background: theme.palette.background.paper, borderRadius: 12 }} />
                  <Area type="monotone" dataKey="savings" stroke="#10B981" fill="url(#savingsGrad)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </SectionCard>
        </Grid>
      </Grid>
    </Box>
  );
}
