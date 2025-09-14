import React from 'react';
import { Box, Typography, Stack, Chip } from '@mui/material';

interface PassengerClassInfoProps {
  adultCount: number;
  childCount: number;
  ticketClass: string;
  trainType: string;
}

export default function PassengerClassInfo({ 
  adultCount, 
  childCount, 
  ticketClass, 
  trainType 
}: PassengerClassInfoProps) {
  return (
    <Box sx={{ px: 2, py: 1 }}>
      <Typography sx={{ fontSize: 12, color: '#000', mb: 1 }}>
        Adult: {adultCount}  Child: {childCount}
      </Typography>
      
      <Stack direction="row" spacing={3} sx={{ mb: 1.5 }}>
        <Box>
          <Typography sx={{ fontSize: 11, color: '#000' }}>प्रथम</Typography>
          <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#000' }}>
            CLASS: {ticketClass}
          </Typography>
          <Typography sx={{ fontSize: 11, color: '#000' }}>प्र श्रे</Typography>
        </Box>
        <Box>
          <Typography sx={{ fontSize: 11, color: '#000' }}>एसी ईएमयू</Typography>
          <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#000' }}>
            TRAIN TYPE: {trainType}
          </Typography>
          <Typography sx={{ fontSize: 11, color: '#000' }}>एसी इमू</Typography>
        </Box>
      </Stack>

      <Chip 
        label="via" 
        size="small" 
        variant="outlined" 
        sx={{ 
          fontSize: 10, 
          height: 20, 
          borderColor: "#6a1b9a", 
          color: "#6a1b9a",
          backgroundColor: 'transparent',
          '& .MuiChip-label': {
            px: 1
          }
        }} 
      />
    </Box>
  );
}