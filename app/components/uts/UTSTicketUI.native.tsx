import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Modal, Pressable, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from 'expo-font';
import { Roboto_400Regular, Roboto_500Medium, Roboto_700Bold } from '@expo-google-fonts/roboto';
import { RobotoMono_400Regular } from '@expo-google-fonts/roboto-mono';
import { NotoSansDevanagari_400Regular } from '@expo-google-fonts/noto-sans-devanagari';
import type { TicketScreenProps } from "../../types/ticket";
import { formatDate, formatTime, formatCurrency, formatPNR } from "../../../src/utils/formatters";
import { ChevronLeft, QrCode } from "lucide-react-native";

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
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Simple header placed below the notch */}
      <SafeAreaView edges={["top"]} style={styles.safeTop}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
            <ChevronLeft color="#333" size={22} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>IR Unreserved Ticketing</Text>
          <View style={styles.headerRightBadge} />
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.outerCard}>
          <View style={styles.ticketCard}>
            {/* Top band */}
            <View style={styles.topBand}>
              <View style={styles.topRow}>
                <Text style={styles.happy}>HAPPY JOURNEY</Text>
                <Text style={styles.journey}>JOURNEY</Text>
                <Text style={styles.dateText}>{formatDate(journeyDate)}</Text>
              </View>
              <View style={[styles.topRow, { marginTop: 6 }]}>
                <Text style={styles.fareText}>{`${formatCurrency(ticket.fare)}/-`}</Text>
                <Text style={styles.smallGrey}>{formatPNR(ticket.pnr)}</Text>
              </View>
              <View style={[styles.topRow, { marginTop: 2 }]}>
                <Text style={styles.utsText}>UTS No: {ticket.id.toUpperCase()}</Text>
                <View style={{ width: 60 }} />
              </View>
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
              <View style={styles.metaRow}>
                <Text style={styles.metaText}>Adult: {ticket.passengerCount}   Child: 0</Text>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={[styles.metaText, styles.metaBold]}>CLASS: FIRST</Text>
                  <Text style={styles.localText}>प्रथम</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={[styles.metaText, styles.metaBold]}>TRAIN TYPE: AC EMU</Text>
                  <Text style={styles.localText}>एसी ईएमयू</Text>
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
              <View style={styles.infoRow}>
                <Text style={styles.infoText}>Total GST:Rs.1.46</Text>
                <View style={{ width: 40 }} />
              </View>
              <Text style={styles.infoText}>Journey Should Commence within 1 hour</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoText}>R18977</Text>
                <Text style={styles.infoText}>Distance:4 km</Text>
              </View>
              <Text style={styles.infoText}>Booking Time:{formatDate(bookingDate)} {formatTime(bookingDate)}</Text>
            </View>

            <View style={styles.noticeBox}>
              <Text style={styles.notice}>
                It is recommended not to perform factory reset or change your handset whenever you are having valid ticket in the mobile.
                Click for Changing Handset with Valid Ticket
              </Text>
            </View>
            <Text style={[styles.noticeBold, { color: '#B71C1C', marginTop: 10 }]}>FOR MEDICAL EMERGENCY | FIRST AID , CONTACT TICKET CHECKING STAFF / GUARD OR DIAL 139</Text>
          </View>

          {/* Buttons */}
          <View style={styles.buttons}>
            <View style={styles.buttonPanel}>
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
        </View>
        <Text style={styles.footer}>Centre for Railway Information Systems (CRIS)</Text>
      </ScrollView>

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
  backBtn: { 
    width: 36, 
    height: 36, 
    alignItems: 'center', 
    justifyContent: 'center' 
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

  content: { paddingBottom: 20 },
  outerCard: {
    margin: 16,
    borderRadius: 14,
    backgroundColor: '#fff',
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  ticketCard: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#D8F3DC',
    borderWidth: 1,
    borderColor: '#cde9cf',
  },
  topBand: { 
    padding: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#80bfa7'
  },
  topRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  happy: { 
    fontFamily: 'Roboto-Bold',
    fontSize: 12, 
    color: '#222',
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  journey: { 
    fontFamily: 'Roboto-Bold',
    fontSize: 12, 
    color: '#222',
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  dateText: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 12, 
    color: '#222' 
  },
  fareText: { 
    fontFamily: 'Roboto-Bold',
    fontSize: 15, 
    color: '#222' 
  },
  utsText: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 12, 
    color: '#222' 
  },
  smallGrey: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 11, 
    color: '#555' 
  },

  stationBlock: { 
    padding: 12 
  },
  stationRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 8 
  },
  avatar: { 
    width: 32, 
    height: 32, 
    borderRadius: 16, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  avatarText: { 
    color: '#fff', 
    fontFamily: 'Roboto-Bold',
    fontSize: 14 
  },
  stationName: { 
    fontFamily: 'Roboto-Bold',
    fontSize: 13, 
    color: '#000',
    textTransform: 'uppercase'
  },
  stationCode: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 11, 
    color: '#333' 
  },
  localText: { 
    fontFamily: 'NotoSansDevanagari-Regular',
    fontSize: 11, 
    color: '#333' 
  },
  localTopText: {
    fontFamily: 'NotoSansDevanagari-Regular',
    fontSize: 11,
    color: '#333'
  },
  metaRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    marginTop: 6 
  },
  metaText: { 
    fontFamily: 'Roboto-Regular',
    fontSize: 12, 
    color: '#222' 
  },
  metaBold: { 
    fontFamily: 'Roboto-Bold' 
  },
  separatorRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, marginBottom: 6 },
  separatorLine: { flex: 1, borderBottomWidth: 1, borderStyle: 'dashed', borderColor: '#bdbdbd' },
  viaChip: { 
    paddingHorizontal: 8, 
    paddingVertical: 2, 
    borderRadius: 10, 
    borderWidth: 1, 
    borderColor: '#8e24aa', 
    marginHorizontal: 8,
    backgroundColor: '#8e24aa'
  },
  viaText: { 
    fontFamily: 'Roboto-Bold',
    fontSize: 10, 
    color: '#fff' 
  },
  infoBox: { 
    backgroundColor: '#cfead4', 
    borderRadius: 6, 
    padding: 8, 
    marginTop: 10 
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
    marginTop: 8 
  },
  noticeBox: {
    backgroundColor: '#F1F3F4',
    borderRadius: 6,
    padding: 8,
    marginTop: 6
  },
  noticeBold: {
    fontFamily: 'Roboto-Bold',
    fontSize: 10,
    color: '#B71C1C'
  },

  buttons: { 
    paddingHorizontal: 12, 
    paddingBottom: 12, 
    gap: 8 
  },
  buttonPanel: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2
  },
  ctaBtn: { 
    backgroundColor: '#f36b21', 
    paddingVertical: 12, 
    borderRadius: 22, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3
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
    marginTop: 8,
    marginBottom: 16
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
