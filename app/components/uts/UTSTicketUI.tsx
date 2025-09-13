import React from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Paper,
  Chip,
  Button,
  Stack,
  Divider,
  Avatar,
} from "@mui/material";
import ArrowBackIosNewOutlinedIcon from "@mui/icons-material/ArrowBackIosNewOutlined";
import QrCode2OutlinedIcon from "@mui/icons-material/QrCode2Outlined";
import { TicketScreenProps } from "../../../src/types/ticket";
import { formatDate, formatTime, formatCurrency } from "../../../src/utils/formatters";

export default function UTSTicketUI({ ticket, qrData, onBack }: TicketScreenProps) {
  const bookingDate = new Date(ticket.bookingDate);
  const journeyDate = new Date(ticket.date);
  const depTime = new Date(ticket.departureTime);

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {/* Header like the real app */}
      <AppBar position="static" elevation={1} sx={{ backgroundColor: "#ffffff", color: "#222" }}>
        <Toolbar sx={{ minHeight: "60px !important" }}>
          <IconButton edge="start" onClick={onBack}>
            <ArrowBackIosNewOutlinedIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: 16 }}>
            IR Unreserved Ticketing
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
        </Toolbar>
      </AppBar>

      {/* Ticket Body */}
      <Box sx={{ display: "flex", justifyContent: "center", padding: 2 }}>
        <Paper
          elevation={3}
          sx={{
            width: "100%",
            maxWidth: 420,
            borderRadius: 2,
            overflow: "hidden",
            backgroundColor: "#D8F3DC", // light mint like real UTS
            border: "1px solid #cde9cf",
          }}
        >
          {/* Top Bar inside card */}
          <Box sx={{ padding: 1.5, paddingBottom: 0.5 }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Typography sx={{ fontWeight: 700, fontSize: 12 }}>HAPPY JOURNEY</Typography>
              <Typography sx={{ fontWeight: 700, fontSize: 12 }}>JOURNEY</Typography>
              <Typography sx={{ fontSize: 12 }}>{formatDate(journeyDate)}</Typography>
            </Stack>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 0.5 }}>
              <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{formatCurrency(ticket.fare)}</Typography>
              <Typography sx={{ fontSize: 12 }}>UTS No: {ticket.id}</Typography>
            </Stack>
          </Box>

          <Divider sx={{ borderColor: "#cde9cf" }} />

          {/* From / To details */}
          <Box sx={{ p: 1.5 }}>
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
              <Avatar sx={{ bgcolor: "#8e24aa", width: 28, height: 28, fontSize: 14 }}>S</Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontWeight: 700, fontSize: 12 }}>{ticket.from}</Typography>
                <Typography sx={{ fontSize: 11, color: "#333" }}>{ticket.fromCode}</Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
              <Avatar sx={{ bgcolor: "#6a1b9a", width: 28, height: 28, fontSize: 14 }}>D</Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontWeight: 700, fontSize: 12 }}>{ticket.to}</Typography>
                <Typography sx={{ fontSize: 11, color: "#333" }}>{ticket.toCode}</Typography>
              </Box>
            </Stack>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1} justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography sx={{ fontSize: 12 }}>Adult: {ticket.passengerCount}  Child: 0</Typography>
              <Stack direction="row" spacing={2}>
                <Typography sx={{ fontSize: 12, fontWeight: 700 }}>CLASS: FIRST</Typography>
                <Typography sx={{ fontSize: 12, fontWeight: 700 }}>TRAIN TYPE: AC EMU</Typography>
              </Stack>
            </Stack>

            <Chip label="via" size="small" variant="outlined" sx={{ fontSize: 10, height: 18, borderColor: "#80bfa7", color: "#2e7d32" }} />

            <Box sx={{ mt: 1.5, backgroundColor: "#cfead4", borderRadius: 1, p: 1 }}>
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                <Typography sx={{ fontSize: 11 }}>SAC: 996411</Typography>
                <Typography sx={{ fontSize: 11 }}>Total GST: Rs. 1.46</Typography>
              </Stack>
              <Typography sx={{ fontSize: 11 }}>Journey Should Commence within 1 hour</Typography>
              <Stack direction="row" justifyContent="space-between" sx={{ mt: 0.5 }}>
                <Typography sx={{ fontSize: 11 }}>R18977</Typography>
                <Typography sx={{ fontSize: 11 }}>Distance: 4 km</Typography>
              </Stack>
              <Typography sx={{ fontSize: 11, mt: 0.5 }}>
                Booking Time: {formatDate(bookingDate)} {formatTime(bookingDate)}
              </Typography>
            </Box>

            <Typography sx={{ fontSize: 10, color: "#444", mt: 1 }}>
              It is recommended not to perform factory reset or change your handset whenever you are having valid ticket in the
              mobile. Click for Changing Handset with Valid Ticket
            </Typography>
          </Box>

          {/* Action Buttons inside the card */}
          <Box sx={{ px: 2, pb: 2 }}>
            <Stack spacing={1}>
              <Button
                variant="contained"
                startIcon={<QrCode2OutlinedIcon />}
                sx={{
                  backgroundColor: "#ff6b35",
                  borderRadius: 3,
                  fontWeight: 700,
                  '&:hover': { backgroundColor: "#e55a2b" },
                }}
                onClick={() => console.log("Open QR code:", qrData)}
              >
                OPEN QR CODE
              </Button>
              <Button variant="contained" sx={{ backgroundColor: "#ff6b35", borderRadius: 3, fontWeight: 700 }}>
                NEXT TRAINS TO {ticket.to.toUpperCase()}.
              </Button>
              <Button variant="contained" sx={{ backgroundColor: "#ff6b35", borderRadius: 3, fontWeight: 700 }}>
                OK
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Box>

      <Box sx={{ textAlign: "center", pb: 2 }}>
        <Typography variant="caption" sx={{ fontSize: 10, color: "#777" }}>
          Centre for Railway Information Systems (CRIS)
        </Typography>
      </Box>
    </Box>
  );
}
