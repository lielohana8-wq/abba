'use client';

import {
  Box, Grid, Card, CardContent, Typography, Stack, TextField, Slider,
  Divider, alpha, useTheme,
} from '@mui/material';
import { AttachMoney, Schedule, Bolt, Calculate } from '@mui/icons-material';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { PageHeader, SectionCard, TooltipHelp } from '@/components/ui';
import { useROICalculator } from '@/hooks';

export default function ROIPage() {
  const theme = useTheme();
  const { inputs, updateInput, results } = useROICalculator();

  const chartData = [
    { name: 'Labor', value: Math.max(results.laborSaving, 0), color: '#3B82F6' },
    { name: 'Material', value: Math.max(results.materialSaving, 0), color: '#8B5CF6' },
    { name: 'Energy', value: Math.max(results.energySaving, 0), color: '#10B981' },
  ].filter((d) => d.value > 0);

  return (
    <Box>
      <PageHeader
        title="ROI Calculator"
        subtitle="Calculate the economic value of improvement ideas"
      />

      <Grid container spacing={3}>
        {/* Inputs */}
        <Grid item xs={12} md={6}>
          <Stack spacing={2.5}>
            <SectionCard title="Savings Inputs" tooltip="Enter your estimated savings for each category">
              <Stack spacing={3}>
                {/* Time Saved */}
                <Box>
                  <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                    <Schedule sx={{ fontSize: 20, color: '#3B82F6' }} />
                    <Typography variant="subtitle2" fontWeight={600}>Time Saved (hours/week)</Typography>
                  </Stack>
                  <Slider
                    value={inputs.timeSavedHours}
                    onChange={(_, v) => updateInput('timeSavedHours', v as number)}
                    min={0} max={40} step={0.5}
                    valueLabelDisplay="auto"
                    sx={{ color: '#3B82F6' }}
                  />
                  <TextField
                    type="number" size="small" value={inputs.timeSavedHours}
                    onChange={(e) => updateInput('timeSavedHours', Number(e.target.value))}
                    sx={{ width: 120 }}
                  />
                </Box>

                {/* Material Savings */}
                <Box>
                  <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                    <AttachMoney sx={{ fontSize: 20, color: '#8B5CF6' }} />
                    <Typography variant="subtitle2" fontWeight={600}>Material Savings (units/month)</Typography>
                  </Stack>
                  <Slider
                    value={inputs.materialSavings}
                    onChange={(_, v) => updateInput('materialSavings', v as number)}
                    min={0} max={1000} step={10}
                    valueLabelDisplay="auto"
                    sx={{ color: '#8B5CF6' }}
                  />
                  <TextField
                    type="number" size="small" value={inputs.materialSavings}
                    onChange={(e) => updateInput('materialSavings', Number(e.target.value))}
                    sx={{ width: 120 }}
                  />
                </Box>

                {/* Energy Savings */}
                <Box>
                  <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                    <Bolt sx={{ fontSize: 20, color: '#10B981' }} />
                    <Typography variant="subtitle2" fontWeight={600}>Energy Savings (kWh/day)</Typography>
                  </Stack>
                  <Slider
                    value={inputs.energySavings}
                    onChange={(_, v) => updateInput('energySavings', v as number)}
                    min={0} max={500} step={5}
                    valueLabelDisplay="auto"
                    sx={{ color: '#10B981' }}
                  />
                  <TextField
                    type="number" size="small" value={inputs.energySavings}
                    onChange={(e) => updateInput('energySavings', Number(e.target.value))}
                    sx={{ width: 120 }}
                  />
                </Box>
              </Stack>
            </SectionCard>

            <SectionCard title="Cost Rates" tooltip="Adjust unit costs for more accurate calculations">
              <Stack spacing={2}>
                <TextField
                  label="Labor cost ($/hour)" type="number" size="small" fullWidth
                  value={inputs.laborCostPerHour}
                  onChange={(e) => updateInput('laborCostPerHour', Number(e.target.value))}
                />
                <TextField
                  label="Material cost ($/unit)" type="number" size="small" fullWidth
                  value={inputs.materialCostUnit}
                  onChange={(e) => updateInput('materialCostUnit', Number(e.target.value))}
                />
                <TextField
                  label="Energy cost ($/kWh)" type="number" size="small" fullWidth
                  value={inputs.energyCostUnit}
                  onChange={(e) => updateInput('energyCostUnit', Number(e.target.value))}
                />
              </Stack>
            </SectionCard>
          </Stack>
        </Grid>

        {/* Results */}
        <Grid item xs={12} md={6}>
          <Stack spacing={2.5}>
            {/* Total */}
            <Card sx={{
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              color: '#fff',
            }}>
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <Calculate sx={{ fontSize: 40, mb: 1, opacity: 0.9 }} />
                <Typography variant="overline" sx={{ opacity: 0.8 }}>Estimated Yearly Savings</Typography>
                <Typography variant="h2" fontWeight={800} sx={{ my: 1 }}>
                  ${results.totalYearlySavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  ${(results.totalYearlySavings / 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}/month
                </Typography>
              </CardContent>
            </Card>

            {/* Breakdown */}
            <SectionCard title="Savings Breakdown">
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 12, height: 12, borderRadius: 1, bgcolor: '#3B82F6' }} />
                    <Typography variant="body2">Labor</Typography>
                  </Stack>
                  <Typography variant="subtitle2" fontWeight={700}>
                    ${results.laborSaving.toLocaleString(undefined, { maximumFractionDigits: 0 })}/yr
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 12, height: 12, borderRadius: 1, bgcolor: '#8B5CF6' }} />
                    <Typography variant="body2">Material</Typography>
                  </Stack>
                  <Typography variant="subtitle2" fontWeight={700}>
                    ${results.materialSaving.toLocaleString(undefined, { maximumFractionDigits: 0 })}/yr
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 12, height: 12, borderRadius: 1, bgcolor: '#10B981' }} />
                    <Typography variant="body2">Energy</Typography>
                  </Stack>
                  <Typography variant="subtitle2" fontWeight={700}>
                    ${results.energySaving.toLocaleString(undefined, { maximumFractionDigits: 0 })}/yr
                  </Typography>
                </Stack>
              </Stack>

              {chartData.length > 0 && (
                <Box sx={{ height: 200, mt: 2 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={chartData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                        {chartData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                      </Pie>
                      <RechartsTooltip formatter={(v: number) => `$${v.toLocaleString()}`} />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              )}
            </SectionCard>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
