import React, { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import HomeScreenWeb from './HomeScreenWeb';
import TicketScreen from '../ticket';
import { mockRootProps } from '../../ticketMockData';

// Create a theme for the MUI components
const theme = createTheme({
  palette: {
    primary: {
      main: '#FF6B35',
    },
    secondary: {
      main: '#666',
    },
  },
  typography: {
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
});

export default function AppNavigation() {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'ticket'>('home');

  const navigateToTicket = () => {
    console.log('Navigating to ticket screen...');
    setCurrentScreen('ticket');
  };

  const navigateToHome = () => {
    setCurrentScreen('home');
  };

  const handleDownload = () => {
    console.log('Download ticket functionality');
    // Implement download logic here
  };

  const handleShare = () => {
    console.log('Share ticket functionality');
    // Implement share logic here
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* Debug indicator */}
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        backgroundColor: 'rgba(0,0,0,0.8)', 
        color: 'white', 
        padding: '4px 8px', 
        fontSize: '12px', 
        zIndex: 9999 
      }}>
        Current Screen: {currentScreen}
      </div>
      
      {currentScreen === 'home' ? (
        <HomeScreenWeb onShowTicket={navigateToTicket} />
      ) : (
        <TicketScreen
          ticket={mockRootProps.ticket}
          qrData={mockRootProps.qrData}
          onBack={navigateToHome}
          onDownload={handleDownload}
          onShare={handleShare}
        />
      )}
    </ThemeProvider>
  );
}