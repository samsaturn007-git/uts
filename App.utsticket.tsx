import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import UTSTicketUI from './app/components/uts/UTSTicketUI';
import { mockRootProps } from './ticketMockData';

const theme = createTheme({
  typography: {
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  palette: {
    primary: {
      main: '#ff6b35',
    },
  },
});

export default function App() {
  const handleBack = () => {
    console.log('Back button clicked');
  };

  const handleDownload = () => {
    console.log('Download ticket functionality');
  };

  const handleShare = () => {
    console.log('Share ticket functionality');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <UTSTicketUI
        ticket={mockRootProps.ticket}
        qrData={mockRootProps.qrData}
        onBack={handleBack}
        onDownload={handleDownload}
        onShare={handleShare}
      />
    </ThemeProvider>
  );
}