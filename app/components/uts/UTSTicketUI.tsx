import React from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Paper,
  Divider,
} from "@mui/material";
import ArrowBackIosNewOutlinedIcon from "@mui/icons-material/ArrowBackIosNewOutlined";
import { TicketScreenProps } from "../../../src/types/ticket";
import TicketHeader from "./TicketHeader";
import StationInfo from "./StationInfo";
import PassengerClassInfo from "./PassengerClassInfo";
import TicketDetails from "./TicketDetails";
import TicketFooter from "./TicketFooter";
import TicketActions from "./TicketActions";

export default function UTSTicketUI({ ticket, qrData, onBack }: TicketScreenProps) {
  const bookingDate = new Date(ticket.bookingDate);
  const journeyDate = new Date(ticket.date);

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {/* Header - white background */}
      <AppBar position="static" elevation={0} sx={{ backgroundColor: "#ffffff", borderBottom: '1px solid #e0e0e0' }}>
        <Toolbar sx={{ minHeight: "28px !important", px: 2, py: 0.5 }}>
          <IconButton edge="start" onClick={onBack} sx={{ color: '#333', mr: 1 }}>
            <ArrowBackIosNewOutlinedIcon />
          </IconButton>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1, justifyContent: 'center', ml: -5 }}>
            <Box sx={{ 
              width: 24, 
              height: 24, 
              backgroundColor: '#ff6b35', 
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Typography sx={{ fontSize: 10, color: 'white', fontWeight: 700 }}>
                IR
              </Typography>
            </Box>
            <Typography variant="h6" sx={{ 
              fontWeight: 400, 
              fontSize: 16, 
              color: '#333' 
            }}>
              IR Unreserved Ticketing
            </Typography>
          </Box>
          <Box sx={{ 
            width: 20, 
            height: 20, 
            backgroundColor: '#ff6b35', 
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Typography sx={{ fontSize: 8, color: 'white', fontWeight: 700 }}>
              IR
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Ticket Body */}
      <Box sx={{ display: "flex", justifyContent: "center", px: 1.5, pt: 0, pb: 0.5, mt: 0 }}>
        <Paper
          elevation={5}
          sx={{
            width: "100%",
            maxWidth: 400,
            borderRadius: 3,
            overflow: "hidden",
            backgroundColor: "#b8e6c1",
            border: "1px solid #a5d6ad",
            boxShadow: '0 10px 30px rgba(0,0,0,0.25), 0 6px 12px rgba(0,0,0,0.18)',
          }}
        >
          {/* Ticket Header */}
          <TicketHeader 
            fare={ticket.fare}
            ticketId={ticket.id}
            journeyDate={journeyDate}
            pnr={ticket.pnr}
          />

          <Divider sx={{ borderColor: "#a5d6ad", mx: 2 }} />

          {/* Station Information */}
          <StationInfo 
            fromStation={ticket.from}
            fromCode={ticket.fromCode}
            toStation={ticket.to}
            toCode={ticket.toCode}
          />

          {/* Passenger and Class Info */}
          <PassengerClassInfo 
            adultCount={ticket.passengerCount}
            childCount={0}
            ticketClass={ticket.ticketClass}
            trainType="AC EMU"
          />

          <Divider sx={{ borderColor: "#a5d6ad", mx: 2, my: 0.5 }} />

          {/* Ticket Details */}
          <TicketDetails 
            bookingDate={bookingDate}
            distance="4 km"
            sacCode="996411"
            gstAmount="Rs.1.46"
            referenceNumber="R18977"
            irCode="27AAAGM0289C2ZI"
          />

          {/* Action Buttons */}
          <TicketActions 
            qrData={qrData}
            destinationStation={ticket.to}
          />
        </Paper>
      </Box>
      
      {/* Footer Text */}
      <TicketFooter />

      {/* Bottom Text */}
      <Box sx={{ textAlign: "center", pb: 0.5, pt: 0.5 }}>
        <Typography variant="caption" sx={{ fontSize: 10, color: "#777" }}>
          Centre for Railway Information Systems (CRIS)
        </Typography>
      </Box>
    </Box>
  );
}
