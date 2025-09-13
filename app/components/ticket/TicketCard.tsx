import React from 'react';
import { Card, Box, Typography, Divider } from '@mui/material';
import { TicketData } from '../../types/ticket';
import JourneyDetails from './JourneyDetails';
import FareDisplay from './FareDisplay';
import QRCodeSection from './QRCodeSection';
import StatusBadge from './StatusBadge';

interface TicketCardProps {
  ticket: TicketData;
  qrData: string;
}

export default function TicketCard({ ticket, qrData }: TicketCardProps) {
  return (
    <Card
      sx={{
        margin: 2,
        borderRadius: 3,
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e0e0e0',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          backgroundColor: '#FF6B35',
          padding: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box>
          <Typography
            variant="h6"
            sx={{
              color: 'white',
              fontSize: '16px',
              fontWeight: 700,
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            UTS TICKET
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'white',
              fontSize: '10px',
              opacity: 0.9,
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            IR Unreserved Ticketing
          </Typography>
        </Box>
        <StatusBadge status={ticket.status} />
      </Box>

      {/* Journey Details */}
      <JourneyDetails
        from={ticket.from}
        fromCode={ticket.fromCode}
        to={ticket.to}
        toCode={ticket.toCode}
        date={ticket.date}
        departureTime={ticket.departureTime}
        ticketClass={ticket.ticketClass}
      />

      <Divider sx={{ borderColor: '#e0e0e0' }} />

      {/* QR Code and Fare in two columns */}
      <Box sx={{ display: 'flex', padding: 2, gap: 2 }}>
        <Box sx={{ flex: 1 }}>
          <QRCodeSection qrData={qrData} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <FareDisplay
            fare={ticket.fare}
            pnr={ticket.pnr}
            bookingId={ticket.id}
            bookingDate={ticket.bookingDate}
            passengerCount={ticket.passengerCount}
            validityHours={ticket.validityHours}
          />
        </Box>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          backgroundColor: '#f8f9fa',
          padding: 2,
          textAlign: 'center',
          borderTop: '1px solid #e0e0e0',
        }}
      >
        <Typography
          variant="caption"
          sx={{
            fontSize: '9px',
            color: '#666',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          Centre for Railway Information Systems (CRIS)
        </Typography>
      </Box>
    </Card>
  );
}