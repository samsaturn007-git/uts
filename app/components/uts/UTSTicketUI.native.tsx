import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Pressable, ActivityIndicator } from "react-native";
import { useFonts } from 'expo-font';
import { Roboto_400Regular, Roboto_500Medium, Roboto_700Bold } from '@expo-google-fonts/roboto';
import { RobotoMono_400Regular } from '@expo-google-fonts/roboto-mono';
import { NotoSansDevanagari_400Regular } from '@expo-google-fonts/noto-sans-devanagari';
import type { TicketScreenProps } from "../../types/ticket";
import { formatDate, formatTime, formatCurrency, formatPNR } from "../../../src/utils/formatters";
import { QrCode } from "lucide-react-native";
import HeaderComponent from "./HeaderComponent";

export default function UTSTicketUI({ ticket, qrData, onBack }: TicketScreenProps) {
  const [fontsLoaded] = useFonts({
    'Roboto-Regular': Roboto_400Regular,
    'Roboto-Medium': Roboto_500Medium,
    'Roboto-Bold': Roboto_700Bold,
    'Roboto-Mono': RobotoMono_400Regular,
    'NotoSansDevanagari-Regular': NotoSansDevanagari_400Regular,
  });
  const bookingDate = new Date(ticket.bookingDate);
  const journeyDate = new Date(ticket.date);
  const [qrOpen, setQrOpen] = useState(false);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#ff6b35" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <HeaderComponent onBack={onBack || (() => {})} />

      <View style={styles.content}>
        <View style={styles.outerCard}>
          {/* Ticket Card with integrated buttons */}
          <View style={styles.ticketCard}>
            {/* Top band */}
            <View style={styles.topBand}>
              <View style={styles.topRow}>
                <Text style={styles.happy}>HAPPY JOURNEY</Text>
                <View style={styles.rightGroup}>
                  <Text style={styles.journey}>JOURNEY</Text>
                  <Text style={styles.dateText}>{formatDate(journeyDate)}</Text>
                </View>
              </View>
              <View style={[styles.topRow, { marginTop: 4 }]}>
                <Text style={styles.fareText}>{`${formatCurrency(ticket.fare)}/-`}</Text>
                <Text style={styles.pnrText}>{formatPNR(ticket.pnr)}</Text>
              </View>
              <Text style={styles.utsText}>UTS No: {ticket.id.toUpperCase()}</Text>
            </View>

            {/* From / To */}
            <View style={styles.stationBlock}>
              {/* Source */}
              <View style={styles.stationRow}>
                <View style={[styles.avatar, { backgroundColor: '#8e24aa' }]}>
                  <Text style={styles.avatarText}>S</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.localTopText}>वसई रोड(27)</Text>
                  <Text style={styles.stationName}>{ticket.from}</Text>
                  <Text style={styles.localText}>वसई रोड</Text>
                </View>
              </View>

              {/* Destination */}
              <View style={styles.stationRow}>
                <View style={[styles.avatar, { backgroundColor: '#6a1b9a' }]}>
                  <Text style={styles.avatarText}>D</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.localTopText}>नायगांव</Text>
                  <Text style={styles.stationName}>{ticket.to}</Text>
                  <Text style={styles.localText}>नायगांव</Text>
                </View>
              </View>

              {/* Meta Row */}
              <Text style={styles.passengerText}>Adult: {ticket.passengerCount}  Child: 0</Text>
              
              <View style={styles.classTrainRow}>
                <View style={styles.classSection}>
                  <Text style={styles.hindiTopText}>प्रथम</Text>
                  <Text style={styles.classText}>CLASS: FIRST</Text>
                  <Text style={styles.hindiBottomText}>प्र श्रे</Text>
                </View>
                <View style={styles.trainSection}>
                  <Text style={styles.hindiTopText}>एसी ईएमयू</Text>
                  <Text style={styles.trainText}>TRAIN TYPE: AC EMU</Text>
                  <Text style={styles.hindiBottomText}>एसी इमू</Text>
                </View>
              </View>
            </View>

            <View style={styles.separatorRow}>
              <View style={styles.separatorLine} />
              <View style={styles.viaChip}><Text style={styles.viaText}>via</Text></View>
              <View style={styles.separatorLine} />
            </View>

            <View style={styles.infoBox}>
              <View style={styles.infoRow}>
                <Text style={styles.infoText}>SAC:996411</Text>
                <Text style={styles.infoText}>IR:27AAAGM0289C2ZI</Text>
              </View>
              <Text style={styles.infoText}>Total GST:Rs.1.46</Text>
              <Text style={styles.infoText}>Journey Should Commence within 1 hour</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoText}>R18977</Text>
                <Text style={styles.infoText}>Distance: 4 km</Text>
              </View>
              <Text style={styles.infoText}>Booking Time:{formatDate(bookingDate)} {formatTime(bookingDate)}</Text>
            </View>
          </View>

          <Text style={styles.notice}>
            It is recommended not to perform factory reset or change your handset whenever you are having valid ticket in the mobile. Click for Changing Handset with Valid Ticket
          </Text>
          <Text style={styles.emergencyText}>
            FOR MEDICAL EMERGENCY / FIRST AID, CONTACT TICKET CHECKING STAFF/GUARD OR DIAL 139
          </Text>

          {/* Buttons integrated into the ticket rectangle with white background */}
          <View style={styles.buttonSection}>
            <TouchableOpacity style={styles.ctaBtn} onPress={() => setQrOpen(true)}>
              <Text style={styles.ctaText}>OPEN QR CODE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ctaBtn}>
              <Text style={styles.ctaText}>NEXT TRAINS TO {ticket.to.toUpperCase()}.</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ctaBtn} onPress={onBack}>
              <Text style={styles.ctaText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.footer}>Centre for Railway Information Systems (CRIS)</Text>
      </View>

      {/* QR Modal */}
      <Modal visible={qrOpen} animationType="fade" transparent onRequestClose={() => setQrOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Ticket QR Code</Text>
            <View style={styles.qrBox}>
              <QrCode color="#333" size={120} />
            </View>
            <Text style={styles.modalData} numberOfLines={1}>{qrData}</Text>
            <Pressable onPress={() => setQrOpen(false)} style={styles.modalCloseBtn}>
              <Text style={styles.modalCloseText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  // Typography styles
  header: {
    height: 56,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e5e5',
  },
  safeTop: { 
    backgroundColor: '#ffffff' 
  },
  safeTopOrange: { 
    backgroundColor: '#ff6b35' 
  },
  backText: { 
    fontSize: 18, 
    fontFamily: 'Roboto-Bold',
    color: '#333' 
  },
  headerTitle: { 
    fontSize: 16, 
    fontFamily: 'Roboto-Bold',
    color: '#222' 
  },
  headerRightBadge: {
    width: 36,
    height: 36
  },
  headerChip: {
    backgroundColor: '#e6f0fa',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#cfe3f7'
  },
  headerChipText: {
    fontFamily: 'Roboto-Bold',
    fontSize: 13,
    color: '#2b6ca3'
  },

  content: { paddingBottom: 4, paddingTop: 0, flex: 1, justifyContent: 'space-between' },
  outerCard: {
    marginHorizontal: 12,
    marginTop: 4,
    marginBottom: 4,
    borderRadius: 12,
    backgroundColor: '#fff',
    padding: 6,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },
  ticketCard: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#b8e6c1',
    borderWidth: 1,
    borderColor: '#a5d6ad',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  topBand: { 
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#a5d6ad'
  },
  topRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  happy: { 
    fontFamily: 'Roboto-Bold',
    fontSize: 14, 
    color: '#000',
    fontWeight: '700'
  },
  journey: { 
    fontFamily: 'Roboto-Bold',
    fontSize: 12, 
    color: '#000',
    fontWeight: '700'
  },
  dateText: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 12, 
    color: '#000' 
  },
  fareText: { 
    fontFamily: 'Roboto-Bold',
    fontSize: 16, 
    color: '#000',
    fontWeight: '700'
  },
  pnrText: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 12, 
    color: '#000' 
  },
  utsText: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 12, 
    color: '#000',
    marginTop: 2
  },

  stationBlock: { 
    paddingHorizontal: 14,
    paddingVertical: 8
  },
  stationRow: { 
    flexDirection: 'row', 
    alignItems: 'flex-start', 
    marginBottom: 8 
  },
  avatar: { 
    width: 28, 
    height: 28, 
    borderRadius: 14, 
    alignItems: 'center', 
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 2
  },
  avatarText: { 
    color: '#fff', 
    fontFamily: 'Roboto-Bold',
    fontSize: 12,
    fontWeight: '700'
  },
  stationName: { 
    fontFamily: 'Roboto-Bold',
    fontSize: 14, 
    color: '#000',
    fontWeight: '700',
    marginVertical: 1
  },
  localText: { 
    fontFamily: 'NotoSansDevanagari-Regular',
    fontSize: 11, 
    color: '#000' 
  },
  localTopText: {
    fontFamily: 'NotoSansDevanagari-Regular',
    fontSize: 11,
    color: '#000'
  },
  passengerText: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 12, 
    color: '#000',
    marginBottom: 4
  },
  classTrainRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 4
  },
  classSection: {
    alignItems: 'flex-start',
  },
  trainSection: {
    alignItems: 'flex-end',
  },
  hindiTopText: {
    fontFamily: 'NotoSansDevanagari-Regular',
    fontSize: 11,
    color: '#000'
  },
  classText: {
    fontFamily: 'Roboto-Bold',
    fontSize: 12,
    color: '#000',
    fontWeight: '700',
    marginVertical: 1
  },
  trainText: {
    fontFamily: 'Roboto-Bold',
    fontSize: 12,
    color: '#000',
    fontWeight: '700',
    marginVertical: 1
  },
  hindiBottomText: {
    fontFamily: 'NotoSansDevanagari-Regular',
    fontSize: 11,
    color: '#000'
  },
  separatorRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginHorizontal: 14,
    marginVertical: 4
  },
  separatorLine: { 
    flex: 1, 
    height: 1,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#a5d6ad'
  },
  viaChip: { 
    paddingHorizontal: 10, 
    paddingVertical: 3, 
    borderRadius: 12, 
    borderWidth: 1, 
    borderColor: '#8e24aa', 
    marginHorizontal: 8,
    backgroundColor: '#8e24aa'
  },
  viaText: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 10, 
    color: '#fff' 
  },
  infoBox: { 
    backgroundColor: '#a8d4ae', 
    borderRadius: 6, 
    padding: 8, 
    marginHorizontal: 14,
    marginVertical: 4,
  },
  infoRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between' 
  },
  infoText: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 11, 
    color: '#222', 
    marginBottom: 2 
  },
  notice: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 10, 
    color: '#444', 
    marginHorizontal: 12,
    marginTop: 4,
    lineHeight: 12,
  },
  emergencyText: {
    fontFamily: 'Roboto-Bold',
    fontSize: 11,
    color: '#B71C1C',
    textAlign: 'center',
    marginHorizontal: 12,
    marginTop: 4,
    marginBottom: 8,
  },

  buttonSection: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    paddingHorizontal: 12,
    paddingTop: 4,
    paddingBottom: 8,
    gap: 4,
    marginTop: -8,
  },
  ctaBtn: { 
    backgroundColor: '#f36b21', 
    paddingVertical: 10, 
    borderRadius: 22, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3,
    marginBottom: 2
  },
  ctaText: { 
    fontFamily: 'Roboto-Bold',
    color: '#fff', 
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },

  footer: { 
    fontFamily: 'Roboto-Regular',
    textAlign: 'center', 
    color: '#777', 
    fontSize: 10,
    marginTop: 2,
    marginBottom: 4
  },

  modalBackdrop: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  modalCard: { 
    width: '85%', 
    backgroundColor: '#fff', 
    borderRadius: 12, 
    padding: 16, 
    alignItems: 'center' 
  },
  modalTitle: { 
    fontFamily: 'Roboto-Bold',
    fontSize: 16, 
    marginBottom: 8 
  },
  qrBox: { 
    width: 180, 
    height: 180, 
    borderWidth: 1, 
    borderColor: '#e0e0e0', 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderRadius: 8, 
    marginVertical: 8, 
    backgroundColor: '#fff' 
  },
  modalData: { 
    fontFamily: 'Roboto-Mono',
    fontSize: 12, 
    color: '#555', 
    marginBottom: 10 
  },
  modalCloseBtn: { 
    backgroundColor: '#ff6b35', 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 8 
  },
  modalCloseText: { 
    fontFamily: 'Roboto-Bold',
    color: '#fff' 
  },
});
