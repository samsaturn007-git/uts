import React from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from "react-native";
import {
  Ticket,
  QrCode,
  Zap,
  MapPin,
  Calendar,
  X,
  RotateCcw,
  Eye,
  Wallet,
  User,
  CreditCard,
  ArrowLeftRight,
  Bell,
  ScanLine,
  MoreVertical,
  HelpCircle,
  Settings,
} from "lucide-react-native";

interface HomeScreenProps {
  onShowTicket?: () => void;
}

export default function HomeScreen({ onShowTicket }: HomeScreenProps) {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B35" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
            <View style={styles.logo}>
              {/* Try to load the logo, fallback to Settings icon if it fails */}
              <Image 
                source={require('../assets/images/railwaylogo.png')} 
                style={styles.logoImage}
                alt="Indian Railways logo"
                onError={(error) => {
                  console.log('Logo failed to load:', error);
                }}
              />
              {/* Fallback icon - remove this once logo works */}
              <Settings color="white" size={18} style={{ position: 'absolute', opacity: 0.3 }} />
            </View>
            <View>
              <Text style={styles.headerTitle}>UTS</Text>
              <Text style={styles.headerSubtitle}>IR Unreserved Ticketing</Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerIcon}>
              <ScanLine color="white" size={20} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIcon}>
              <Bell color="white" size={20} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIcon}>
              <MoreVertical color="white" size={20} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Main Action Buttons */}
        <View style={styles.mainActions}>
          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIcon}>
              <Ticket color="white" size={18} />
            </View>
            <Text style={styles.actionText}>Journey{"\n"}Ticket</Text>
            <View style={styles.activeIndicator} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIcon}>
              <QrCode color="white" size={18} />
            </View>
            <Text style={styles.actionText}>QR{"\n"}Booking</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIcon}>
              <Zap color="white" size={18} />
            </View>
            <Text style={styles.actionText}>Quick{"\n"}Booking</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIcon}>
              <MapPin color="white" size={18} />
            </View>
            <Text style={styles.actionText}>Platform{"\n"}Ticket</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIcon}>
              <Calendar color="white" size={18} />
            </View>
            <Text style={styles.actionText}>Season{"\n"}Ticket</Text>
          </TouchableOpacity>
        </View>

        {/* Secondary Actions Grid */}
        <View style={styles.secondaryActions}>
          <TouchableOpacity style={[styles.secondaryCard, styles.cardShadow]}>
            <X color="#000" size={20} />
            <Text style={styles.secondaryText}>CANCEL TICKET</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.secondaryCard, styles.cardShadow]}>
            <RotateCcw color="#000" size={20} />
            <Text style={styles.secondaryText}>BOOKING HISTORY</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.secondaryCard, styles.cardShadow]}
            onPress={() => {
              console.log('Navigate to ticket screen');
              if (onShowTicket) {
                onShowTicket();
              }
              // Navigate to the dedicated show-ticket page
              router.push('/show-ticket');
            }}
          >
            <Eye color="#000" size={20} />
            <Text style={styles.secondaryText}>SHOW TICKET</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.secondaryCard, styles.cardShadow]}>
            <Wallet color="#000" size={20} />
            <Text style={styles.secondaryText}>R-WALLET</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.secondaryCard, styles.cardShadow]}>
            <User color="#000" size={20} />
            <Text style={styles.secondaryText}>PROFILE</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.secondaryCard, styles.cardShadow]}>
            <CreditCard color="#000" size={20} />
            <Text style={styles.secondaryText}>TRANSACTIONS</Text>
          </TouchableOpacity>
        </View>

        {/* Normal Booking Section */}
        <View style={[styles.bookingSection, styles.enhancedShadow]}>
          <View style={styles.bookingSectionHeader}>
            <Text style={styles.bookingSectionTitle}>NORMAL BOOKING</Text>
          </View>

          <View style={styles.bookingOptions}>
            <TouchableOpacity style={styles.radioOption}>
              <View style={styles.radioButton}>
                <View style={styles.radioSelected} />
              </View>
              <Text style={styles.radioText}>Book & Travel (Paperless)</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.radioOption}>
              <View style={styles.radioButtonEmpty} />
              <Text style={styles.radioText}>Book & Print (Paper)</Text>
            </TouchableOpacity>
          </View>

          {/* Station Selection */}
          <View style={styles.stationSelection}>
            <View style={styles.stationContainer}>
              <Text style={styles.stationLabel}>Depart from</Text>
              <Text style={styles.stationCode}>STN</Text>
              <Text style={styles.stationName}>Station Name</Text>
            </View>

            <TouchableOpacity style={styles.swapButton}>
              <ArrowLeftRight color="#666" size={20} />
            </TouchableOpacity>

            <View style={styles.stationContainer}>
              <Text style={styles.stationLabel}>Going to</Text>
              <Text style={styles.stationCode}>STN</Text>
              <Text style={styles.stationName}>Station Name</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtonsRow}>
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>NEXT TRAINS</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>GET FARE</Text>
            </TouchableOpacity>
          </View>

          {/* Superfast Link */}
          <TouchableOpacity style={styles.superfastLink}>
            <Text style={styles.superfastText}>BOOK SUPERFAST SURCHARGE</Text>
          </TouchableOpacity>
        </View>

        {/* Extra bottom spacing */}
        <View style={styles.extraBottomSpacing} />
      </ScrollView>

      {/* Help Button */}
      <TouchableOpacity style={styles.helpButton}>
        <Text style={styles.helpText}>HELP</Text>
        <View style={styles.helpCircle}>
          <HelpCircle color="white" size={20} />
        </View>
      </TouchableOpacity>

      {/* Bottom Info - Fixed at bottom */}
      <View style={styles.bottomInfo}>
        <Text style={styles.versionText}>G.16.75 (15.1.55)</Text>
        <Text style={styles.centerText}>
          Centre for Railway Information Systems (CRIS)
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: "#FF6B35",
    paddingTop: 50, // Add top padding to account for status bar area
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  headerTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "white",
    fontSize: 11,
    opacity: 0.9,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIcon: {
    marginLeft: 12,
    padding: 4,
  },
  content: {
    flex: 1,
  },
  mainActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: "white",
    position: "relative",
  },
  actionButton: {
    alignItems: "center",
    flex: 1,
    position: "relative",
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FF6B35",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
  },
  actionText: {
    fontSize: 9,
    textAlign: "center",
    color: "#333",
    fontWeight: "500",
    lineHeight: 11,
  },
  secondaryActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: "#F5F5F5",
    rowGap: 4,
    columnGap: 2,
    justifyContent: "space-between",
  },
  secondaryCard: {
    width: "32.5%",
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  secondaryText: {
    fontSize: 8,
    color: "#FF6B35",
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 6,
    lineHeight: 9,
  },
  bookingSection: {
    backgroundColor: "white",
    marginTop: 6,
    marginHorizontal: 14,
    borderRadius: 8,
    overflow: "hidden",
    elevation: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },
  bookingSectionHeader: {
    backgroundColor: "#FF6B35",
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  bookingSectionTitle: {
    color: "white",
    fontSize: 13,
    fontWeight: "bold",
  },
  bookingOptions: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
  },
  radioOption: {
    flexDirection: "row",
    alignItems: "center",
  },
  radioButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#FF6B35",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },
  radioSelected: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#FF6B35",
  },
  radioButtonEmpty: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#CCC",
    marginRight: 6,
  },
  radioText: {
    fontSize: 11,
    color: "#333",
  },
  stationSelection: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  stationContainer: {
    flex: 1,
    alignItems: "center",
  },
  stationLabel: {
    fontSize: 11,
    color: "#666",
    marginBottom: 2,
  },
  stationCode: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 2,
  },
  stationName: {
    fontSize: 9,
    color: "#666",
    borderBottomWidth: 1,
    borderBottomColor: "#FF6B35",
    paddingBottom: 2,
    paddingHorizontal: 35, // Extend the underline width to match button width
    textAlign: "center",
  },
  swapButton: {
    marginHorizontal: 16,
    padding: 4,
  },
  actionButtonsRow: {
    flexDirection: "row",
    paddingHorizontal: 14,
    paddingBottom: 10,
    gap: 10,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#FF6B35",
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "white",
    fontSize: 11,
    fontWeight: "bold",
  },
  superfastLink: {
    alignItems: "center",
    paddingBottom: 10,
  },
  superfastText: {
    color: "#4CAF50",
    fontSize: 11,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
  bottomInfo: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingVertical: 12,
    paddingBottom: 20,
    backgroundColor: "#F5F5F5",
  },
  versionText: {
    fontSize: 10,
    color: "#FF6B35",
    marginBottom: 2,
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontWeight: "500",
  },
  centerText: {
    fontSize: 10,
    color: "#FF6B35",
    textAlign: "center",
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontWeight: "400",
  },
  helpButton: {
    position: "absolute",
    bottom: 60,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  helpText: {
    color: "#000",
    fontSize: 12,
    fontWeight: "500",
    marginRight: 10,
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  helpCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FF6B35",
    justifyContent: "center",
    alignItems: "center",
    // Subtle shadow for help button
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.06)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  logoImage: {
    width: 38,
    height: 38,
    borderRadius: 19,
    // Subtle drop shadow for logo
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.15), 0 1px 3px rgba(0, 0, 0, 0.1)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  activeIndicator: {
    position: "absolute",
    bottom: -6,
    left: -8,
    width: "120%",
    height: 1,
    backgroundColor: "#FF6B35",
  },
  extraBottomSpacing: {
    height: 120,
  },
  enhancedShadow: {
    // Very subtle shadow for web compatibility
    boxShadow: "0 3px 10px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)",
    // Fallback for React Native
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  cardShadow: {
    // Very subtle shadow for cards
    boxShadow: "0 1px 4px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)",
    // Fallback for React Native
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 2,
  },
});
