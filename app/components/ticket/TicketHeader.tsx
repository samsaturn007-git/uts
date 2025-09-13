import React from 'react';
import { AppBar, Toolbar, IconButton, Typography, Box } from '@mui/material';
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';

interface TicketHeaderProps {
  onBack?: () => void;
}

export default function TicketHeader({ onBack }: TicketHeaderProps) {
  return (
    <AppBar 
      position="static" 
      sx={{ 
        backgroundColor: '#FF6B35',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Toolbar sx={{ minHeight: '64px !important', paddingTop: 1 }}>
        <IconButton
          edge="start"
          color="inherit"
          onClick={onBack}
          sx={{ marginRight: 2 }}
        >
          <ArrowBackIosNewOutlinedIcon />
        </IconButton>
        
        <Box sx={{ flexGrow: 1 }}>
          <Typography
            variant="h6"
            sx={{
              fontSize: '18px',
              fontWeight: 700,
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            My Ticket
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: '11px',
              opacity: 0.9,
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            UTS Digital Ticket
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}