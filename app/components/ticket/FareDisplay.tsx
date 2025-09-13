import React from 'react';
import { Box, Typography, Divider } from '@mui/material';
import { formatCurrency, formatPNR, formatDate, formatTime } from '../../../src/utils/formatters';

interface FareDisplayProps {
  fare: number;
  pnr: string;
  bookingId: string;
  bookingDate: string;
  passengerCount: number;
  validityHours: number;
}

export default function FareDisplay({
  fare,
  pnr,
  bookingId,
  bookingDate,
  passengerCount,
  validityHours,
}: FareDisplayProps) {
  const bookingDateTime = new Date(bookingDate);

  return (
    <Box sx={{ padding: 2 }}>
      <Typography
        variant="h6"
        sx={{
          fontSize: '14px',
          fontWeight: 700,
          color: '#FF6B35',
          marginBottom: 2,
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        TICKET INFORMATION
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: 1 }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: '11px',
            color: '#666',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          PNR
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: '11px',
            fontWeight: 600,
            color: '#333',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          {formatPNR(pnr)}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: 1 }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: '11px',
            color: '#666',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          Booking ID
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: '11px',
            fontWeight: 600,
            color: '#333',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          {bookingId}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: 1 }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: '11px',
            color: '#666',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          Passengers
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: '11px',
            fontWeight: 600,
            color: '#333',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          {passengerCount}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: 1 }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: '11px',
            color: '#666',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          Booked On
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: '11px',
            fontWeight: 600,
            color: '#333',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          {formatDate(bookingDateTime)} {formatTime(bookingDateTime)}
        </Typography>
      </Box>

      <Divider sx={{ marginY: 2, borderColor: '#e0e0e0' }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: 1 }}>
        <Typography
          variant="body1"
          sx={{
            fontSize: '14px',
            fontWeight: 700,
            color: '#333',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          Total Fare
        </Typography>
        <Typography
          variant="h6"
          sx={{
            fontSize: '16px',
            fontWeight: 700,
            color: '#FF6B35',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          {formatCurrency(fare)}
        </Typography>
      </Box>

      <Typography
        variant="caption"
        sx={{
          fontSize: '9px',
          color: '#666',
          fontStyle: 'italic',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        Valid for {validityHours} hours from booking time
      </Typography>
    </Box>
  );
}