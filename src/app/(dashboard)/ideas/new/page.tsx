'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box, Card, CardContent, Typography, TextField, Button, Stack,
  FormControl, InputLabel, Select, MenuItem, Chip, IconButton,
  Alert, alpha, useTheme,
} from '@mui/material';
import { CloudUpload, Close, AutoAwesome, ArrowBack, Send } from '@mui/icons-material';
import { PageHeader, TooltipHelp } from '@/components/ui';

export default function NewIdeaPage() {
  const theme = useTheme();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [department, setDepartment] = useState('');
  const [campaign, setCampaign] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [duplicateWarning, setDuplicateWarning] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    // Simulate duplicate check
    if (title.toLowerCase().includes('conveyor')) {
      setDuplicateWarning(true);
      return;
    }
    router.push('/ideas');
  };

  return (
    <Box data-tour="submit-idea">
      <PageHeader title="Submit New Idea" subtitle="Share your improvement suggestion" />

      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.back()}
        sx={{ mb: 2 }}
        variant="text"
      >
        Back to Ideas
      </Button>

      <Card sx={{ maxWidth: 720 }}>
        <CardContent sx={{ p: 4 }}>
          <Stack spacing={3}>
            {/* Title */}
            <Box>
              <Stack direction="row" alignItems="center" mb={0.5}>
                <Typography variant="subtitle2" fontWeight={600}>Idea Title</Typography>
                <TooltipHelp text="A clear, concise title that describes your improvement idea." />
              </Stack>
              <TextField
                fullWidth
                placeholder="e.g., Automated material sorting in packaging area"
                value={title}
                onChange={(e) => { setTitle(e.target.value); setDuplicateWarning(false); }}
              />
            </Box>

            {/* Description */}
            <Box>
              <Stack direction="row" alignItems="center" mb={0.5}>
                <Typography variant="subtitle2" fontWeight={600}>Description</Typography>
                <TooltipHelp text="Describe the problem and your proposed solution in detail." />
              </Stack>
              <TextField
                fullWidth
                multiline
                rows={5}
                placeholder="Describe the current problem and your proposed improvement…"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Box>

            {/* Department + Campaign */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <FormControl fullWidth size="small">
                <InputLabel>Department</InputLabel>
                <Select value={department} label="Department" onChange={(e) => setDepartment(e.target.value)}>
                  {['Production', 'Warehouse', 'Packaging', 'Maintenance', 'Quality'].map((d) => (
                    <MenuItem key={d} value={d}>{d}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth size="small">
                <InputLabel>Campaign (optional)</InputLabel>
                <Select value={campaign} label="Campaign (optional)" onChange={(e) => setCampaign(e.target.value)}>
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="energy">Reduce Energy Consumption</MenuItem>
                  <MenuItem value="waste">Zero Waste Initiative</MenuItem>
                </Select>
              </FormControl>
            </Stack>

            {/* File Upload */}
            <Box>
              <Stack direction="row" alignItems="center" mb={1}>
                <Typography variant="subtitle2" fontWeight={600}>Attachments</Typography>
                <TooltipHelp text="Upload photos or videos to support your idea." />
              </Stack>
              <Box
                sx={{
                  border: `2px dashed ${theme.palette.divider}`,
                  borderRadius: 3,
                  p: 3,
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': { borderColor: theme.palette.primary.main, bgcolor: alpha(theme.palette.primary.main, 0.02) },
                }}
                component="label"
              >
                <input type="file" hidden multiple accept="image/*,video/*" onChange={handleFileUpload} />
                <CloudUpload sx={{ fontSize: 36, color: 'text.secondary', mb: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  Drop files here or click to upload
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Images and videos up to 10MB each
                </Typography>
              </Box>
              {files.length > 0 && (
                <Stack direction="row" spacing={1} mt={1.5} flexWrap="wrap">
                  {files.map((f, i) => (
                    <Chip
                      key={i}
                      label={f.name}
                      size="small"
                      onDelete={() => removeFile(i)}
                      deleteIcon={<Close sx={{ fontSize: 14 }} />}
                    />
                  ))}
                </Stack>
              )}
            </Box>

            {/* Duplicate Warning */}
            {duplicateWarning && (
              <Alert severity="warning" sx={{ borderRadius: 2 }}>
                <Typography variant="body2" fontWeight={600} mb={0.5}>
                  Similar idea detected
                </Typography>
                <Typography variant="caption">
                  An idea titled &quot;Automated conveyor belt alignment sensor&quot; was submitted previously.
                  Consider improving the existing idea or adjusting your submission.
                </Typography>
              </Alert>
            )}

            {/* Actions */}
            <Stack direction="row" spacing={2} justifyContent="flex-end" pt={1}>
              <Button variant="outlined" startIcon={<AutoAwesome />}>
                AI Suggestions
              </Button>
              <Button
                variant="contained"
                endIcon={<Send />}
                onClick={handleSubmit}
                disabled={!title || !description || !department}
              >
                Submit Idea
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
