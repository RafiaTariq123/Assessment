import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import { ProgressBar } from './ProgressBar';

// Pure React Native Vector Wooden Chest Graphic matching Duolingo Daily Quest chest
function WoodenChestIcon({ size = 42 }) {
  return (
    <View style={[chestStyles.chestBox, { width: size, height: size }]}>
      {/* Wooden Chest Lid */}
      <View style={chestStyles.lid} />
      {/* Wooden Chest Body */}
      <View style={chestStyles.body}>
        {/* Metal Lock / Keyhole */}
        <View style={chestStyles.lockPlate}>
          <View style={chestStyles.keyhole} />
        </View>
        {/* Bronze Straps */}
        <View style={chestStyles.strapLeft} />
        <View style={chestStyles.strapRight} />
      </View>
    </View>
  );
}

const chestStyles = StyleSheet.create({
  chestBox: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lid: {
    width: '90%',
    height: '35%',
    backgroundColor: '#C67D34',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 2,
    borderColor: '#7A4312',
  },
  body: {
    width: '100%',
    height: '55%',
    backgroundColor: '#A05C20',
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    borderWidth: 2,
    borderColor: '#7A4312',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockPlate: {
    width: 12,
    height: 14,
    backgroundColor: '#E8A838',
    borderRadius: 3,
    borderWidth: 1.5,
    borderColor: '#7A4312',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 3,
  },
  keyhole: {
    width: 3,
    height: 5,
    backgroundColor: '#4A280B',
    borderRadius: 1.5,
  },
  strapLeft: {
    position: 'absolute',
    left: 6,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#E8A838',
  },
  strapRight: {
    position: 'absolute',
    right: 6,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#E8A838',
  },
});

export function DailyQuests({ xpProgress = 0, xpTotal = 20 }) {
  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>DAILY QUESTS</Text>
        <View style={styles.timerContainer}>
          <Text style={styles.clockIcon}>⏱</Text>
          <Text style={styles.timerText}>11H</Text>
        </View>
      </View>

      {/* Daily Quest Goal 1 */}
      <Text style={styles.questTitle}>Earn 20 XP</Text>
      <View style={styles.progressRow}>
        <View style={styles.progressBarWrapper}>
          <ProgressBar
            current={xpProgress}
            total={xpTotal}
            height={24}
            fillColor={COLORS.pinkHeaderProgressFill}
            trackColor={COLORS.pinkHeaderProgressTrack}
            textColor="#9EAEB7"
          />
        </View>
        <View style={styles.chestContainer}>
          <WoodenChestIcon size={44} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 1.2,
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  clockIcon: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginRight: 4,
  },
  timerText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 0.8,
  },
  questTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textWhite,
    marginBottom: 12,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBarWrapper: {
    flex: 1,
    marginRight: 14,
  },
  chestContainer: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
