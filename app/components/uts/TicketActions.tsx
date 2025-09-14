import React from 'react';
import { Box, Button, Stack } from '@mui/material';
import QrCode2OutlinedIcon from '@mui/icons-material/QrCode2Outlined';

interface TicketActionsProps {
  qrData: string;
  destinationStation: string;
  onQrClick?: () => void;
}

export default function TicketActions({ qrData, destinationStation, onQrClick }: TicketActionsProps) {
  return (
    <Box sx={{ px: 2, pb: 2 }}>
      <Stack spacing={1}>
        <Button
          variant="contained"
          startIcon={<QrCode2OutlinedIcon />}
          sx={{
            backgroundColor: "#ff6b35",
            borderRadius: 3,
            fontWeight: 700,
            fontSize: 12,
            py: 1.2,
            textTransform: 'none',
            '&:hover': { backgroundColor: "#e55a2b" },
          }}
          onClick={() => {
            console.log("Open QR code:", qrData);
            if (onQrClick) onQrClick();
          }}
        >
          OPEN QR CODE
        </Button>
        
        <Button 
          variant="contained" 
          sx={{ 
            backgroundColor: "#ff6b35", 
            borderRadius: 3, 
            fontWeight: 700,
            fontSize: 12,
            py: 1.2,
            textTransform: 'none',
            '&:hover': { backgroundColor: "#e55a2b" },
          }}
        >
          NEXT TRAINS TO {destinationStation.toUpperCase()}.
        </Button>
        
        <Button 
          variant="contained" 
          sx={{ 
            backgroundColor: "#ff6b35", 
            borderRadius: 3, 
            fontWeight: 700,
            fontSize: 12,
            py: 1.2,
            textTransform: 'none',
            '&:hover': { backgroundColor: "#e55a2b" },
          }}
        >
          OK
        </Button>
      </Stack>
    </Box>
  );
}