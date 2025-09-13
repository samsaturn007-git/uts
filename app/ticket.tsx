import React from 'react';
import { Box, Container } from '@mui/material';
import { TicketScreenProps } from '../src/types/ticket';
import TicketHeader from './components/ticket/TicketHeader';
import TicketCard from './components/ticket/TicketCard';
import ActionButtons from './components/ticket/ActionButtons';

export default function TicketScreen({ 
  ticket, 
  qrData, 
  onBack, 
  onDownload, 
  onShare 
}: TicketScreenProps) {
  const handleDownload = () => {
    console.log('Download ticket');
    if (onDownload) onDownload();
  };

  const handleShare = () => {
    console.log('Share ticket');
    if (onShare) onShare();
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <TicketHeader onBack={onBack} />
      
      <Container 
        maxWidth="sm" 
        sx={{ 
          flex: 1, 
          paddingY: 0,
          paddingX: 0,
        }}
      >
        <TicketCard ticket={ticket} qrData={qrData} />
        <ActionButtons onDownload={handleDownload} onShare={handleShare} />
      </Container>
    </Box>
  );
}