import React from 'react';
import { Box, Typography, Divider } from '@mui/material';
import { formatDate, formatTime } from '../../../src/utils/formatters';

interface JourneyDetailsProps {
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  date: string;
  departureTime: string;
  ticketClass: string;
}

export default function JourneyDetails({
  from,
  fromCode,
  to,
  toCode,
  date,
  departureTime,
  ticketClass,
}: JourneyDetailsProps) {
  const journeyDate = new Date(date);
  const depTime = new Date(departureTime);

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
        JOURNEY DETAILS
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
        <Box sx={{ textAlign: 'center', flex: 1 }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: '10px',
              color: '#666',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            From
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontSize: '16px',
              fontWeight: 700,
              color: '#333',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            {fromCode}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: '9px',
              color: '#666',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            {from}
          </Typography>
        </Box>

        <Box sx={{ padding: '0 16px' }}>
          <Divider orientation="horizontal" sx={{ width: '40px', borderColor: '#FF6B35', borderWidth: 1 }} />
        </Box>

        <Box sx={{ textAlign: 'center', flex: 1 }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: '10px',
              color: '#666',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            To
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontSize: '16px',
              fontWeight: 700,
              color: '#333',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            {toCode}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: '9px',
              color: '#666',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            {to}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
        <Box>
          <Typography
            variant="body2"
            sx={{
              fontSize: '10px',
              color: '#666',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            Date
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#333',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            {formatDate(journeyDate)}
          </Typography>
        </Box>

        <Box>
          <Typography
            variant="body2"
            sx={{
              fontSize: '10px',
              color: '#666',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            Time
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#333',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            {formatTime(depTime)}
          </Typography>
        </Box>

        <Box>
          <Typography
            variant="body2"
            sx={{
              fontSize: '10px',
              color: '#666',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            Class
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#333',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            {ticketClass}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}