import React from 'react';
import { Box, Typography } from '@mui/material';
import QrCode2OutlinedIcon from '@mui/icons-material/QrCode2Outlined';

interface QRCodeSectionProps {
  qrData: string;
}

export default function QRCodeSection({ qrData }: QRCodeSectionProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 2,
        backgroundColor: '#f8f9fa',
        borderRadius: 2,
        border: '2px dashed #FF6B35',
      }}
    >
      <Box
        sx={{
          width: 120,
          height: 120,
          backgroundColor: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 1,
          border: '1px solid #e0e0e0',
          marginBottom: 1,
        }}
      >
        <QrCode2OutlinedIcon 
          sx={{ 
            fontSize: 80, 
            color: '#333' 
          }} 
        />
      </Box>
      <Typography
        variant="caption"
        sx={{
          textAlign: 'center',
          color: '#666',
          fontSize: '10px',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        Show this QR code to TTE
      </Typography>
    </Box>
  );
}