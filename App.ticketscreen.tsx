import React from 'react';
import TicketScreen from './app/ticket';
import { mockRootProps } from './ticketMockData';

export default function App() {
  const handleBack = () => {
    console.log('Navigate back to home screen');
  };

  const handleDownload = () => {
    console.log('Download ticket functionality');
  };

  const handleShare = () => {
    console.log('Share ticket functionality');
  };

  return (
    <TicketScreen 
      {...mockRootProps}
      onBack={handleBack}
      onDownload={handleDownload}
      onShare={handleShare}
    />
  );
}