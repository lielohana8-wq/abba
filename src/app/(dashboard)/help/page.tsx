'use client';

import { useState } from 'react';
import {
  Box, Grid, Card, CardContent, CardActionArea, Typography, Stack,
  TextField, InputAdornment, Accordion, AccordionSummary, AccordionDetails,
  Chip, alpha, useTheme,
} from '@mui/material';
import {
  Search, ExpandMore, Lightbulb, Dashboard, Campaign, Calculate,
  Map, EmojiEvents, Help, PlayCircle,
} from '@mui/icons-material';
import { PageHeader } from '@/components/ui';

const categories = [
  { name: 'Getting Started', icon: <PlayCircle />, count: 4, color: '#3B82F6' },
  { name: 'Submitting Ideas', icon: <Lightbulb />, count: 6, color: '#10B981' },
  { name: 'Dashboard & Analytics', icon: <Dashboard />, count: 5, color: '#8B5CF6' },
  { name: 'Campaigns', icon: <Campaign />, count: 3, color: '#F59E0B' },
  { name: 'ROI Calculator', icon: <Calculate />, count: 4, color: '#EF4444' },
  { name: 'Innovation Map', icon: <Map />, count: 3, color: '#0891B2' },
];

const faqs = [
  { q: 'How do I submit an idea?', a: 'Navigate to the Ideas page and click "Submit Idea". Fill in the title, description, select your department, and optionally attach photos or videos. You can also submit ideas through the Idea Chat feature.', category: 'Submitting Ideas' },
  { q: 'What happens after I submit an idea?', a: 'Your idea enters the review pipeline. A manager will evaluate it and update the status to Approved, Under Review, or Rejected. You can track the status in the Ideas section.', category: 'Submitting Ideas' },
  { q: 'How is the ROI calculated?', a: 'The ROI engine considers three factors: time saved (hours/week × labor cost), material savings (units/month × cost), and energy savings (kWh/day × rate). These are annualized to give a yearly estimate.', category: 'ROI Calculator' },
  { q: 'What is the Innovation Map?', a: 'The Innovation Map is an interactive visualization of your factory floor showing heatmaps of innovation activity. Areas with more ideas and higher savings appear warmer, helping managers identify innovation hotspots.', category: 'Innovation Map' },
  { q: 'How does the leaderboard work?', a: 'Employees are ranked based on number of submitted ideas, approved ideas, and the total financial value generated. Rankings update in real-time as ideas progress through the pipeline.', category: 'Campaigns' },
  { q: 'Can I use the AI Idea Generator?', a: 'The AI Generator is available on Advanced and Premium plans. Describe a problem, select a department, and the AI will suggest targeted improvement ideas with confidence scores.', category: 'Getting Started' },
];

export default function HelpPage() {
  const theme = useTheme();
  const [search, setSearch] = useState('');

  const filteredFaqs = faqs.filter(
    (f) => !search || f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      <PageHeader title="Help Center" subtitle="Guides, tutorials, and answers to common questions" />

      {/* Search */}
      <TextField
        placeholder="Search help articles…"
        fullWidth
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3, maxWidth: 600 }}
        InputProps={{ startAdornment: <InputAdornment position="start"><Search sx={{ color: 'text.secondary' }} /></InputAdornment> }}
      />

      {/* Categories */}
      <Grid container spacing={2} mb={4}>
        {categories.map((cat) => (
          <Grid item xs={6} sm={4} md={2} key={cat.name}>
            <Card sx={{ textAlign: 'center', '&:hover': { borderColor: cat.color, transform: 'translateY(-2px)' }, transition: 'all 0.2s' }}>
              <CardActionArea sx={{ p: 2.5 }}>
                <Box sx={{ color: cat.color, mb: 1 }}>{cat.icon}</Box>
                <Typography variant="caption" fontWeight={600} display="block">{cat.name}</Typography>
                <Typography variant="caption" color="text.secondary">{cat.count} articles</Typography>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* FAQ */}
      <Typography variant="h6" fontWeight={700} mb={2}>Frequently Asked Questions</Typography>
      <Stack spacing={1}>
        {filteredFaqs.map((faq, i) => (
          <Accordion key={i} disableGutters elevation={0} sx={{
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: '12px !important',
            '&:before': { display: 'none' },
            '&.Mui-expanded': { borderColor: theme.palette.primary.main },
          }}>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Help sx={{ fontSize: 18, color: 'text.secondary' }} />
                <Typography variant="subtitle2" fontWeight={600}>{faq.q}</Typography>
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" color="text.secondary" lineHeight={1.7}>{faq.a}</Typography>
              <Chip label={faq.category} size="small" sx={{ mt: 1.5, fontSize: '0.7rem' }} />
            </AccordionDetails>
          </Accordion>
        ))}
      </Stack>
    </Box>
  );
}
