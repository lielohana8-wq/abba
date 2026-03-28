'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Box, Card, Typography, Stack, TextField, IconButton, Avatar,
  Chip, Divider, alpha, useTheme, Menu, MenuItem, ListItemIcon, ListItemText,
} from '@mui/material';
import {
  Send, Image, Report, Lightbulb, MoreVert, AutoAwesome,
} from '@mui/icons-material';
import { PageHeader, TooltipHelp } from '@/components/ui';

interface Message {
  id: string;
  content: string;
  sender: string;
  type: 'text' | 'idea' | 'problem' | 'image' | 'system';
  timestamp: string;
  isOwn: boolean;
  convertedIdeaId?: string;
}

const mockMessages: Message[] = [
  { id: '1', content: 'I noticed the packaging line keeps jamming at station 3 during the night shift.', sender: 'Mike R.', type: 'problem', timestamp: '9:15 AM', isOwn: false },
  { id: '2', content: 'Same here. I think the roller alignment is off by a few mm.', sender: 'You', type: 'text', timestamp: '9:18 AM', isOwn: true },
  { id: '3', content: '💡 Idea submitted: "Packaging station 3 roller realignment" has been automatically created from this conversation.', sender: 'System', type: 'system', timestamp: '9:18 AM', isOwn: false, convertedIdeaId: 'idea-25' },
  { id: '4', content: 'What if we added a self-adjusting mechanism? I saw something similar in a trade magazine.', sender: 'Lisa T.', type: 'text', timestamp: '9:22 AM', isOwn: false },
  { id: '5', content: 'Great idea Lisa. Let me get a quote from the supplier.', sender: 'You', type: 'text', timestamp: '9:25 AM', isOwn: true },
  { id: '6', content: 'Also, the compressed air pressure in zone B has been fluctuating. Anyone else seeing this?', sender: 'David M.', type: 'problem', timestamp: '9:30 AM', isOwn: false },
];

export default function ChatPage() {
  const theme = useTheme();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!message.trim()) return;
    const newMsg: Message = {
      id: String(Date.now()),
      content: message,
      sender: 'You',
      type: 'text',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true,
    };
    setMessages((prev) => [...prev, newMsg]);
    setMessage('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const getMessageBg = (msg: Message) => {
    if (msg.type === 'system') return alpha(theme.palette.info.main, 0.08);
    if (msg.type === 'problem') return alpha(theme.palette.warning.main, 0.08);
    if (msg.isOwn) return alpha(theme.palette.primary.main, 0.1);
    return theme.palette.background.paper;
  };

  return (
    <Box sx={{ height: 'calc(100vh - 130px)', display: 'flex', flexDirection: 'column' }}>
      <PageHeader
        title="Idea Chat"
        subtitle="Discuss problems and ideas with your team — messages can auto-convert to official ideas"
      />

      {/* Chat Area */}
      <Card sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Messages */}
        <Box sx={{ flex: 1, overflow: 'auto', p: 3 }}>
          <Stack spacing={2}>
            {messages.map((msg) => (
              <Stack
                key={msg.id}
                direction="row"
                justifyContent={msg.isOwn ? 'flex-end' : 'flex-start'}
                alignItems="flex-end"
                spacing={1}
              >
                {!msg.isOwn && msg.type !== 'system' && (
                  <Avatar sx={{ width: 32, height: 32, fontSize: '0.75rem', bgcolor: theme.palette.secondary.main }}>
                    {msg.sender.charAt(0)}
                  </Avatar>
                )}
                <Box
                  sx={{
                    maxWidth: msg.type === 'system' ? '100%' : '65%',
                    bgcolor: getMessageBg(msg),
                    borderRadius: msg.type === 'system' ? 2 : msg.isOwn ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    px: 2.5,
                    py: 1.5,
                    border: msg.type === 'system' ? `1px solid ${alpha(theme.palette.info.main, 0.2)}` : 'none',
                    width: msg.type === 'system' ? '100%' : 'auto',
                  }}
                >
                  {!msg.isOwn && msg.type !== 'system' && (
                    <Typography variant="caption" fontWeight={600} color="primary.main" display="block" mb={0.3}>
                      {msg.sender}
                    </Typography>
                  )}
                  {msg.type === 'problem' && (
                    <Chip icon={<Report sx={{ fontSize: 14 }} />} label="Problem Report" size="small"
                      sx={{ mb: 1, bgcolor: alpha(theme.palette.warning.main, 0.15), color: theme.palette.warning.dark, height: 22, fontSize: '0.68rem' }}
                    />
                  )}
                  {msg.type === 'system' && (
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <AutoAwesome sx={{ fontSize: 18, color: theme.palette.info.main }} />
                      <Typography variant="body2" color="text.secondary">{msg.content}</Typography>
                    </Stack>
                  )}
                  {msg.type !== 'system' && (
                    <Typography variant="body2">{msg.content}</Typography>
                  )}
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block', textAlign: msg.isOwn ? 'right' : 'left' }}>
                    {msg.timestamp}
                  </Typography>
                </Box>
              </Stack>
            ))}
            <div ref={bottomRef} />
          </Stack>
        </Box>

        <Divider />

        {/* Input Area */}
        <Stack direction="row" spacing={1.5} sx={{ p: 2, alignItems: 'flex-end' }}>
          <IconButton size="small" component="label">
            <input hidden type="file" accept="image/*" />
            <Image sx={{ fontSize: 22, color: 'text.secondary' }} />
          </IconButton>

          <IconButton size="small" onClick={(e) => setMenuAnchor(e.currentTarget)}>
            <MoreVert sx={{ fontSize: 22, color: 'text.secondary' }} />
          </IconButton>
          <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
            <MenuItem onClick={() => setMenuAnchor(null)}>
              <ListItemIcon><Lightbulb fontSize="small" /></ListItemIcon>
              <ListItemText>Submit as Idea</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => setMenuAnchor(null)}>
              <ListItemIcon><Report fontSize="small" /></ListItemIcon>
              <ListItemText>Report Problem</ListItemText>
            </MenuItem>
          </Menu>

          <TextField
            fullWidth
            multiline
            maxRows={4}
            placeholder="Type a message or describe a problem…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
          />

          <IconButton
            onClick={handleSend}
            disabled={!message.trim()}
            sx={{
              bgcolor: theme.palette.primary.main,
              color: '#fff',
              '&:hover': { bgcolor: theme.palette.primary.dark },
              '&.Mui-disabled': { bgcolor: alpha(theme.palette.primary.main, 0.3), color: '#fff' },
              width: 42, height: 42,
            }}
          >
            <Send sx={{ fontSize: 20 }} />
          </IconButton>
        </Stack>
      </Card>
    </Box>
  );
}
