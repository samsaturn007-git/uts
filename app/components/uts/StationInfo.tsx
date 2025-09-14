import React from 'react';
import { Box, Typography, Stack, Avatar } from '@mui/material';

interface StationInfoProps {
  fromStation: string;
  fromCode: string;
  toStation: string;
  toCode: string;
}

export default function StationInfo({ fromStation, fromCode, toStation, toCode }: StationInfoProps) {
  return (
    <Box sx={{ px: 2, py: 1 }}>
      {/* Source Station */}
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
        <Avatar sx={{ 
          bgcolor: "#8e24aa", 
          width: 32, 
          height: 32, 
          fontSize: 16,
          fontWeight: 700
        }}>
          S
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontSize: 11, color: '#000', mb: 0.5 }}>
            वसई रोड(27)
          </Typography>
          <Typography sx={{ fontWeight: 700, fontSize: 14, color: '#000' }}>
            {fromStation}
          </Typography>
          <Typography sx={{ fontSize: 11, color: '#000' }}>
            वसई रोड
          </Typography>
        </Box>
      </Stack>

      {/* Destination Station */}
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
        <Avatar sx={{ 
          bgcolor: "#6a1b9a", 
          width: 32, 
          height: 32, 
          fontSize: 16,
          fontWeight: 700
        }}>
          D
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontSize: 11, color: '#000', mb: 0.5 }}>
            नायगाव
          </Typography>
          <Typography sx={{ fontWeight: 700, fontSize: 14, color: '#000' }}>
            {toStation}
          </Typography>
          <Typography sx={{ fontSize: 11, color: '#000' }}>
            नायगाव
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}