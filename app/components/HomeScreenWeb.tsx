import React from 'react';
import { useRouter } from 'expo-router';
import { 
  Box, 
  Typography, 
  Button, 
  Card, 
  CardContent, 
  Stack,
  AppBar,
  Toolbar,
  IconButton,
  Container
} from '@mui/material';
import {
  ConfirmationNumber as TicketIcon,
  QrCode2 as QrCodeIcon,
  FlashOn as ZapIcon,
  LocationOn as MapPinIcon,
  CalendarMonth as CalendarIcon,
  Close as XIcon,
  Refresh as RotateCcwIcon,
  Visibility as EyeIcon,
  AccountBalanceWallet as WalletIcon,
  Person as UserIcon,
  CreditCard,
  SwapHoriz as ArrowLeftRightIcon,
  Notifications as BellIcon,
  QrCodeScanner as ScanLineIcon,
  MoreVert as MoreVerticalIcon,
  HelpOutline as HelpCircleIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';

interface HomeScreenWebProps {
  onShowTicket?: () => void;
}

export default function HomeScreenWeb({ onShowTicket }: HomeScreenWebProps) {
  const router = useRouter();
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#F5F5F5' }}>
      {/* Header */}
      <AppBar position="static" sx={{ backgroundColor: '#FF6B35' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 2,
              }}
            >
              <SettingsIcon sx={{ color: 'white', fontSize: 20 }} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: 'white',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                }}
              >
                UTS
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: 'white',
                  fontSize: '11px',
                  opacity: 0.9,
                  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                }}
              >
                IR Unreserved Ticketing
              </Typography>
            </Box>
          </Box>
          <Stack direction="row" spacing={1}>
            <IconButton sx={{ color: 'white' }}>
              <ScanLineIcon />
            </IconButton>
            <IconButton sx={{ color: 'white' }}>
              <BellIcon />
            </IconButton>
            <IconButton sx={{ color: 'white' }}>
              <MoreVerticalIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ padding: 0 }}>
        {/* Main Action Buttons */}
        <Card sx={{ margin: 0, borderRadius: 0 }}>
          <CardContent sx={{ padding: 1 }}>
            <Stack direction="row" spacing={1} justifyContent="space-around">
              {[
                { icon: TicketIcon, label: 'Journey\nTicket', active: true },
                { icon: QrCodeIcon, label: 'QR\nBooking' },
                { icon: ZapIcon, label: 'Quick\nBooking' },
                { icon: MapPinIcon, label: 'Platform\nTicket' },
                { icon: CalendarIcon, label: 'Season\nTicket' },
              ].map((item, index) => (
                <Box key={index} sx={{ textAlign: 'center', flex: 1 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      backgroundColor: '#FF6B35',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 4px',
                    }}
                  >
                    <item.icon sx={{ color: 'white', fontSize: 18 }} />
                  </Box>
                  <Typography
                    variant="caption"
                    sx={{
                      fontSize: '9px',
                      color: '#333',
                      fontWeight: 500,
                      lineHeight: 1.2,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {item.label}
                  </Typography>
                  {item.active && (
                    <Box
                      sx={{
                        width: '100%',
                        height: 1,
                        backgroundColor: '#FF6B35',
                        marginTop: 0.5,
                      }}
                    />
                  )}
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* Secondary Actions Grid */}
        <Box sx={{ padding: 1, backgroundColor: '#F5F5F5' }}>
          <Stack direction="row" flexWrap="wrap" spacing={0.5} justifyContent="space-between">
            {[
              { icon: XIcon, label: 'CANCEL TICKET' },
              { icon: RotateCcwIcon, label: 'BOOKING HISTORY' },
              { 
                icon: EyeIcon, 
                label: 'SHOW TICKET', 
                onClick: () => {
                  if (onShowTicket) onShowTicket();
                  router.push('/show-ticket');
                }
              },
              { icon: WalletIcon, label: 'R-WALLET' },
              { icon: UserIcon, label: 'PROFILE' },
              { icon: CreditCard, label: 'TRANSACTIONS' },
            ].map((item, index) => (
              <Card
                key={index}
                sx={{
                  width: 'calc(33.33% - 4px)',
                  height: 50,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: '#f8f9fa',
                  },
                }}
                onClick={item.onClick}
              >
                <item.icon sx={{ fontSize: 20, color: '#000', marginBottom: 0.5 }} />
                <Typography
                  variant="caption"
                  sx={{
                    fontSize: '8px',
                    color: '#FF6B35',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    lineHeight: 1,
                  }}
                >
                  {item.label}
                </Typography>
              </Card>
            ))}
          </Stack>
        </Box>

        {/* Normal Booking Section */}
        <Card sx={{ margin: 2, borderRadius: 2 }}>
          <Box sx={{ backgroundColor: '#FF6B35', padding: 1.5 }}>
            <Typography
              variant="h6"
              sx={{
                color: 'white',
                fontSize: '13px',
                fontWeight: 'bold',
                fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              }}
            >
              NORMAL BOOKING
            </Typography>
          </Box>
          
          <CardContent>
            {/* Radio Options */}
            <Stack direction="row" justifyContent="space-around" sx={{ marginBottom: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Box
                  sx={{
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    border: '2px solid #FF6B35',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      backgroundColor: '#FF6B35',
                    }}
                  />
                </Box>
                <Typography variant="body2" sx={{ fontSize: '11px' }}>
                  Book & Travel (Paperless)
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Box
                  sx={{
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    border: '2px solid #CCC',
                    marginRight: 1,
                  }}
                />
                <Typography variant="body2" sx={{ fontSize: '11px' }}>
                  Book & Print (Paper)
                </Typography>
              </Box>
            </Stack>

            {/* Station Selection */}
            <Stack direction="row" alignItems="center" spacing={2} sx={{ marginBottom: 2 }}>
              <Box sx={{ flex: 1, textAlign: 'center' }}>
                <Typography variant="caption" sx={{ fontSize: '11px', color: '#666' }}>
                  Depart from
                </Typography>
                <Typography variant="h6" sx={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>
                  STN
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontSize: '9px',
                    color: '#666',
                    borderBottom: '1px solid #FF6B35',
                    paddingBottom: '2px',
                  }}
                >
                  Station Name
                </Typography>
              </Box>

              <IconButton>
                <ArrowLeftRightIcon sx={{ color: '#666' }} />
              </IconButton>

              <Box sx={{ flex: 1, textAlign: 'center' }}>
                <Typography variant="caption" sx={{ fontSize: '11px', color: '#666' }}>
                  Going to
                </Typography>
                <Typography variant="h6" sx={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>
                  STN
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontSize: '9px',
                    color: '#666',
                    borderBottom: '1px solid #FF6B35',
                    paddingBottom: '2px',
                  }}
                >
                  Station Name
                </Typography>
              </Box>
            </Stack>

            {/* Action Buttons */}
            <Stack direction="row" spacing={1} sx={{ marginBottom: 1 }}>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  backgroundColor: '#FF6B35',
                  borderRadius: 20,
                  fontSize: '11px',
                  fontWeight: 'bold',
                  '&:hover': {
                    backgroundColor: '#e55a2b',
                  },
                }}
              >
                NEXT TRAINS
              </Button>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  backgroundColor: '#FF6B35',
                  borderRadius: 20,
                  fontSize: '11px',
                  fontWeight: 'bold',
                  '&:hover': {
                    backgroundColor: '#e55a2b',
                  },
                }}
              >
                GET FARE
              </Button>
            </Stack>

            {/* Superfast Link */}
            <Box sx={{ textAlign: 'center' }}>
              <Button
                variant="text"
                sx={{
                  color: '#4CAF50',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  textDecoration: 'underline',
                }}
              >
                BOOK SUPERFAST SURCHARGE
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Container>

      {/* Help Button */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 80,
          right: 20,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Typography
          variant="body2"
          sx={{
            marginRight: 1,
            fontSize: '12px',
            fontWeight: 500,
          }}
        >
          HELP
        </Typography>
        <IconButton
          sx={{
            width: 56,
            height: 56,
            backgroundColor: '#FF6B35',
            color: 'white',
            '&:hover': {
              backgroundColor: '#e55a2b',
            },
          }}
        >
          <HelpCircleIcon />
        </IconButton>
      </Box>

      {/* Bottom Info */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          textAlign: 'center',
          padding: 2,
          backgroundColor: '#F5F5F5',
        }}
      >
        <Typography
          variant="caption"
          sx={{
            fontSize: '10px',
            color: '#FF6B35',
            fontWeight: 500,
            display: 'block',
            marginBottom: 0.5,
          }}
        >
          G.16.75 (15.1.55)
        </Typography>
        <Typography
          variant="caption"
          sx={{
            fontSize: '10px',
            color: '#FF6B35',
          }}
        >
          Centre for Railway Information Systems (CRIS)
        </Typography>
      </Box>
    </Box>
  );
}