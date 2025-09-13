import React from 'react';
import { Box, Button } from '@mui/material';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';

interface ActionButtonsProps {
  onDownload?: () => void;
  onShare?: () => void;
}

export default function ActionButtons({ onDownload, onShare }: ActionButtonsProps) {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        gap: 2, 
        padding: 2,
        justifyContent: 'center'
      }}
    >
      <Button
        variant="outlined"
        startIcon={<FileDownloadOutlinedIcon />}
        onClick={onDownload}
        sx={{
          flex: 1,
          borderColor: '#FF6B35',
          color: '#FF6B35',
          fontWeight: 600,
          fontSize: '11px',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          '&:hover': {
            borderColor: '#FF6B35',
            backgroundColor: 'rgba(255, 107, 53, 0.04)',
          },
        }}
      >
        Download
      </Button>
      
      <Button
        variant="contained"
        startIcon={<ShareOutlinedIcon />}
        onClick={onShare}
        sx={{
          flex: 1,
          backgroundColor: '#FF6B35',
          fontWeight: 600,
          fontSize: '11px',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          '&:hover': {
            backgroundColor: '#e55a2b',
          },
        }}
      >
        Share
      </Button>
    </Box>
  );
}