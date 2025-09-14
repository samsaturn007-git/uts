import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { formatDate, formatTime } from '../../../src/utils/formatters';

interface TicketDetailsProps {
  bookingDate: Date;
  distance: string;
  sacCode: string;
  gstAmount: string;
  referenceNumber: string;
  irCode: string;
}

export default function TicketDetails({ 
  bookingDate, 
  distance, 
  sacCode, 
  gstAmount, 
  referenceNumber,
  irCode 
}: TicketDetailsProps) {
  return (
    <Box sx={{ mx: 2, mb: 2 }}>
      <Box sx={{ 
        backgroundColor: "#b8e6c1", 
        borderRadius: 1, 
        p: 1.5,
        border: '1px solid #a5d6ad'
      }}>
        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
          <Typography sx={{ fontSize: 11, color: '#000' }}>
            SAC:{sacCode}
          </Typography>
          <Typography sx={{ fontSize: 11, color: '#000' }}>
            IR:{irCode}
          </Typography>
        </Stack>
        
        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
          <Typography sx={{ fontSize: 11, color: '#000' }}>
            Total GST:{gstAmount}
          </Typography>
        </Stack>
        
        <Typography sx={{ fontSize: 11, color: '#000', mb: 0.5 }}>
          Journey Should Commence within 1 hour
        </Typography>
        
        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
          <Typography sx={{ fontSize: 11, color: '#000' }}>
            {referenceNumber}
          </Typography>
          <Typography sx={{ fontSize: 11, color: '#000' }}>
            Distance: {distance}
          </Typography>
        </Stack>
        
        <Typography sx={{ fontSize: 11, color: '#000' }}>
          Booking Time:{formatDate(bookingDate)} {formatTime(bookingDate)}
        </Typography>
      </Box>
    </Box>
  );
}