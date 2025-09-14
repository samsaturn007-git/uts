import React from 'react';
import { Box, Typography } from '@mui/material';

export default function TicketFooter() {
  return (
    <Box sx={{ px: 2, py: 1 }}>
      <Typography sx={{ 
        fontSize: 10, 
        color: "#444", 
        lineHeight: 1.3,
        textAlign: 'left'
      }}>
        It is recommended not to perform factory reset or change your handset whenever you are having valid ticket in the mobile. Click for Changing Handset with Valid Ticket
      </Typography>
      
      <Typography sx={{ 
        fontSize: 11, 
        color: "#B71C1C", 
        fontWeight: 'bold',
        mt: 1,
        textAlign: 'center'
      }}>
        FOR MEDICAL EMERGENCY / FIRST AID, CONTACT TICKET CHECKING STAFF/GUARD OR DIAL 139
      </Typography>
    </Box>
  );
}
