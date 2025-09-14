import React from 'react';
import UTSTicketUI from './app/components/uts/UTSTicketUI.native';
import { mockRootProps } from './ticketMockData';

export default function TicketScreenPreview() {
  const handleBack = () => {
    console.log('Back button pressed');
  };

  const handleDownload = () => {
    console.log('Download ticket');
  };

  const handleShare = () => {
    console.log('Share ticket');
  };

  return (
    <UTSTicketUI
      ticket={mockRootProps.ticket}
      qrData={mockRootProps.qrData}
      onBack={handleBack}
      onDownload={handleDownload}
      onShare={handleShare}
    />
  );
}