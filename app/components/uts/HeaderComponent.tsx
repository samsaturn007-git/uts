import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';

interface HeaderComponentProps {
  onBack: () => void;
  title?: string;
}

export default function HeaderComponent({ onBack, title = "IR Unreserved Ticketing" }: HeaderComponentProps) {
  const scrollX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startAnimation = () => {
      // Reset position
      scrollX.setValue(200);
      
      // Animate from right to left
      Animated.timing(scrollX, {
        toValue: -200,
        duration: 4000,
        useNativeDriver: true,
      }).start(() => {
        // Restart animation when complete
        startAnimation();
      });
    };

    startAnimation();
  }, [scrollX]);

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#ff6b35" />
      
      {/* Header with orange status bar area and white header */}
      <SafeAreaView style={styles.safeAreaHeader}>
        <View style={styles.headerWhite}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
            <ChevronLeft color="#333" size={22} />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <View style={styles.irBadgeWhite}>
              <Text style={styles.irBadgeTextWhite}>IR</Text>
            </View>
            <View style={styles.animatedTextContainer}>
              <Animated.Text 
                style={[
                  styles.headerTitleDark,
                  {
                    transform: [{ translateX: scrollX }]
                  }
                ]}
              >
                {title}
              </Animated.Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <View style={styles.irBadgeSmallWhite}>
              <Text style={styles.irBadgeTextSmallWhite}>IR</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeAreaHeader: {
    backgroundColor: '#ffffff',
  },
  headerWhite: {
    height: 36,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 0,
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    marginLeft: -36, // Offset for back button
  },
  animatedTextContainer: {
    flex: 1,
    overflow: 'hidden',
    marginLeft: 8,
  },
  headerRight: {
    width: 36,
    alignItems: 'center',
  },
  headerTitleDark: { 
    fontSize: 16, 
    fontFamily: 'Roboto-Regular',
    color: '#333',
    marginLeft: 8,
  },
  irBadgeWhite: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ff6b35',
    alignItems: 'center',
    justifyContent: 'center',
  },
  irBadgeTextWhite: {
    fontSize: 10,
    fontFamily: 'Roboto-Bold',
    color: '#fff',
  },
  irBadgeSmallWhite: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ff6b35',
    alignItems: 'center',
    justifyContent: 'center',
  },
  irBadgeTextSmallWhite: {
    fontSize: 8,
    fontFamily: 'Roboto-Bold',
    color: '#fff',
  },
  backBtn: { 
    width: 36, 
    height: 36, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
});