import React from 'react';
import { StatusBar } from 'react-native';
import UTSTicketUI from './app/components/uts/UTSTicketUI.native';
import { mockRootProps } from './ticketMockData';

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
    <>
      <StatusBar barStyle="light-content" backgroundColor="#ff6b35" />
      <UTSTicketUI
        ticket={mockRootProps.ticket}
        qrData={mockRootProps.qrData}
        onBack={handleBack}
        onDownload={handleDownload}
        onShare={handleShare}
      />
    </>
  );
}