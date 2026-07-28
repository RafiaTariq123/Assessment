import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { COLORS } from '../theme/colors';
import { ProgressBar } from './ProgressBar';

export function HeaderQuest({ progress = 14, total = 30 }) {
  return (
    <View style={styles.headerContainer}>
      {/* Pink Header Background */}
      <View style={styles.pinkHeader}>
        {/* Top Header Content */}
        <View style={styles.topRow}>
          <View>
            <Text style={styles.titleText}>May Quest</Text>
            <View style={styles.timerRow}>
              <Text style={styles.clockIcon}>⏱</Text>
              <Text style={styles.timerText}>17 DAYS</Text>
            </View>
          </View>

          {/* User Character Image Asset */}
          <View style={styles.imageContainer}>
            <Image
              source={require('../assets/may_quest_character.png')}
              style={styles.characterImage}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* May Quest Progress Card */}
        <View style={styles.questCard}>
          <Text style={styles.cardTitle}>Earn 30 Quest Points</Text>
          <ProgressBar
            current={progress}
            total={total}
            height={28}
            fillColor={COLORS.pinkHeaderProgressFill}
            trackColor={COLORS.pinkHeaderProgressTrack}
            textColor="#9EAEB7"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: COLORS.darkBg,
  },
  pinkHeader: {
    backgroundColor: COLORS.pinkHeader,
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titleText: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  clockIcon: {
    fontSize: 13,
    marginRight: 4,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  timerText: {
    fontSize: 13,
    fontWeight: '800',
    color: 'rgba(255, 255, 255, 0.85)',
    letterSpacing: 1,
  },
  imageContainer: {
    width: 90,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
  },
  characterImage: {
    width: 90,
    height: 90,
  },
  questCard: {
    backgroundColor: COLORS.pinkHeaderCardBg,
    borderRadius: 20,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 12,
    letterSpacing: -0.2,
  },
});
