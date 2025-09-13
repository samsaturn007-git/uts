// Ticket status and class enums
export enum TicketStatus {
  VALID = 'VALID',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED'
}

export enum TicketClass {
  SECOND_CLASS = '2S',
  SLEEPER = 'SL',
  GENERAL = 'GEN'
}


// Mock data for UTS ticket display
export const mockRootProps = {
  ticket: {
    id: "XO3SE6621G",
    pnr: "7498514460",
    from: "VASAI ROAD",
    fromCode: "BSR",
    to: "NAIGAON",
    toCode: "NIG",
    date: "2025-09-13T00:00:00+05:30" as const,
    departureTime: "2025-09-13T18:00:00+05:30" as const,
    ticketClass: "FIRST" as const,
    fare: 35.00,
    bookingDate: "2025-09-13T18:16:00+05:30" as const,
    status: "VALID" as const,
    passengerCount: 1,
    validityHours: 4
  },
  qrData: "UTS|XO3SE6621G|BSR|NIG|2025-09-13|18:00|FIRST|35.00"
};