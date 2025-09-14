import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { formatDate, formatCurrency } from '../../../src/utils/formatters';

interface TicketHeaderProps {
  fare: number;
  ticketId: string;
  journeyDate: Date;
  pnr: string;
}

export default function TicketHeader({ fare, ticketId, journeyDate, pnr }: TicketHeaderProps) {
  return (
    <Box sx={{ padding: '12px 16px 8px 16px' }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 0.5 }}>
        <Typography sx={{ fontWeight: 700, fontSize: 14, color: '#000' }}>
          HAPPY JOURNEY
        </Typography>
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography sx={{ fontWeight: 700, fontSize: 12, color: '#000' }}>
            JOURNEY
          </Typography>
          <Typography sx={{ fontSize: 12, color: '#000' }}>
            {formatDate(journeyDate)}
          </Typography>
        </Stack>
      </Stack>
      
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography sx={{ fontWeight: 700, fontSize: 16, color: '#000' }}>
          {formatCurrency(fare)}
        </Typography>
        <Typography sx={{ fontSize: 12, color: '#000' }}>
          {pnr}
        </Typography>
      </Stack>
      
      <Typography sx={{ fontSize: 12, color: '#000', mt: 0.5 }}>
        UTS No: {ticketId}
      </Typography>
    </Box>
  );
}