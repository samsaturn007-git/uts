// Ticket and journey related types
export interface TicketData {
  id: string;
  pnr: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  date: string;
  departureTime: string;
  ticketClass: string;
  fare: number;
  bookingDate: string;
  status: string;
  passengerCount: number;
  validityHours: number;
}

// Props types (data passed to components)
export interface TicketScreenProps {
  ticket: TicketData;
  qrData: string;
  onBack?: () => void;
  onDownload?: () => void;
  onShare?: () => void;
}
