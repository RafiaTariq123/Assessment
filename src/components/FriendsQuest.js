import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import { ProgressBar } from './ProgressBar';
import { AnimatedButton } from './AnimatedButton';

// Custom SVG Golden Chest Icon matching Image 1
function GoldenChest({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="6" width="36" height="14" rx="4" fill="#FFD700" stroke="#C59000" strokeWidth="2"/>
      <rect x="2" y="18" width="40" height="22" rx="4" fill="#FFC000" stroke="#C59000" strokeWidth="2"/>
      <rect x="15" y="17" width="14" height="16" rx="4" fill="#C840E8" stroke="#7A1896" strokeWidth="2"/>
      <circle cx="22" cy="23" r="2.5" fill="#FFFFFF"/>
      <rect x="21" y="23" width="2" height="5" fill="#FFFFFF"/>
      <circle cx="8" cy="29" r="2" fill="#FF2A85"/>
      <circle cx="36" cy="29" r="2" fill="#FF2A85"/>
    </svg>
  );
}

// Custom Friends Banner Graphic matching Image 1
function FriendsBannerGraphic() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Girl Left */}
      <ellipse cx="80" cy="40" rx="38" ry="34" fill="#2A2A2A"/>
      <circle cx="80" cy="54" r="24" fill="#F8D2B0"/>
      <circle cx="68" cy="52" r="9" fill="none" stroke="#FFFFFF" strokeWidth="3"/>
      <circle cx="92" cy="52" r="9" fill="none" stroke="#FFFFFF" strokeWidth="3"/>
      <line x1="77" y1="52" x2="83" y2="52" stroke="#FFFFFF" strokeWidth="3"/>
      <path d="M75 64 Q 80 69, 85 64" stroke="#D64550" strokeWidth="3" fill="none"/>
      <path d="M52 80 Q 80 72, 108 80 L 108 120 L 52 120 Z" fill="#B574D6"/>

      {/* Boy Right */}
      <path d="M136 38 Q 160 26, 184 38 L 184 56 L 136 56 Z" fill="#1E1E1E"/>
      <circle cx="160" cy="56" r="24" fill="#A06B4A"/>
      <ellipse cx="150" cy="54" rx="4" ry="5" fill="#FFFFFF"/>
      <ellipse cx="170" cy="54" rx="4" ry="5" fill="#FFFFFF"/>
      <circle cx="150" cy="54" r="2" fill="#000000"/>
      <circle cx="170" cy="54" r="2" fill="#000000"/>
      <line x1="154" y1="66" x2="166" y2="66" stroke="#FFFFFF" strokeWidth="2.5"/>
      <path d="M132 80 Q 160 72, 188 80 L 188 120 L 132 120 Z" fill="#B574D6"/>
    </svg>
  );
}

export function FriendsQuest({
  friendName = 'Jawad Zaheer',
  nudgeSent = false,
  giftSent = false,
  onPressNudge,
  onPressGift,
}) {
  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>FRIENDS QUEST</Text>
        <Text style={styles.timerText}>⏱ 20H</Text>
      </View>

      {/* Friends Graphic Banner */}
      <View style={styles.bannerContainer}>
        <FriendsBannerGraphic />
      </View>

      {/* Quest Goal Title */}
      <Text style={styles.questTitle}>Complete 25 lessons</Text>

      {/* Progress Bar + Golden Chest */}
      <View style={styles.progressRow}>
        <View style={styles.progressWrapper}>
          <ProgressBar
            current={3}
            total={25}
            height={24}
            fillColor={COLORS.pinkHeader}
            trackColor={COLORS.cardBg}
            textColor="#9EAEB7"
          />
        </View>
        <GoldenChest size={44} />
      </View>

      {/* Friend Breakdown List */}
      <View style={styles.breakdownList}>
        <View style={styles.friendRow}>
          <View style={styles.friendLeft}>
            <View style={[styles.avatarDot, { backgroundColor: COLORS.pinkHeader }]} />
            <Text style={styles.friendName}>You</Text>
          </View>
          <Text style={styles.friendProgress}>3 lessons</Text>
        </View>

        <View style={styles.friendRow}>
          <View style={styles.friendLeft}>
            <View style={[styles.avatarDot, { backgroundColor: COLORS.pinkHeader }]} />
            <Text style={styles.friendName}>{friendName}</Text>
            {nudgeSent && (
              <View style={styles.sentBadge}>
                <Text style={styles.sentBadgeText}>💪 Nudge Sent!</Text>
              </View>
            )}
            {giftSent && (
              <View style={[styles.sentBadge, { borderColor: '#A055AA' }]}>
                <Text style={[styles.sentBadgeText, { color: '#FFA3D7' }]}>🧪 XP Boost Sent!</Text>
              </View>
            )}
          </View>
          <Text style={styles.friendProgress}>0 lessons</Text>
        </View>
      </View>

      {/* Action Buttons: NUDGE & GIFT */}
      <View style={styles.buttonsRow}>
        <View style={styles.buttonHalf}>
          <AnimatedButton
            title={nudgeSent ? 'NUDGE SENT' : 'NUDGE'}
            icon={nudgeSent ? '💪' : '👋'}
            backgroundColor={nudgeSent ? '#18252C' : COLORS.darkBg}
            darkColor={nudgeSent ? '#18252C' : COLORS.cardBg}
            borderColor={nudgeSent ? '#202F36' : COLORS.borderDark}
            textColor={nudgeSent ? '#52656F' : '#FFFFFF'}
            height={50}
            onPress={onPressNudge}
          />
        </View>

        <View style={styles.buttonHalf}>
          <AnimatedButton
            title={giftSent ? 'GIFT SENT' : 'GIFT'}
            icon={giftSent ? '🧪' : '🎁'}
            backgroundColor={giftSent ? '#18252C' : COLORS.darkBg}
            darkColor={giftSent ? '#18252C' : COLORS.cardBg}
            borderColor={giftSent ? '#202F36' : COLORS.borderDark}
            textColor={giftSent ? '#52656F' : '#FFFFFF'}
            height={50}
            onPress={onPressGift}
          />
        </View>
      </View>

      {/* Separator Divider */}
      <View style={styles.divider} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 24,
    backgroundColor: COLORS.darkBg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#77909D',
    letterSpacing: 1.2,
  },
  timerText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FF4B4B',
  },
  bannerContainer: {
    height: 128,
    backgroundColor: COLORS.purpleBannerBg,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#3D284C',
  },
  questTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  progressWrapper: {
    flex: 1,
    marginRight: 14,
  },
  breakdownList: {
    marginBottom: 20,
  },
  friendRow: {
    flexDirection: 'row',
    justify.content: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  friendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  avatarDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  friendName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sentBadge: {
    backgroundColor: '#132836',
    borderWidth: 1,
    borderColor: '#1CB0F6',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 8,
  },
  sentBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1CB0F6',
  },
  friendProgress: {
    fontSize: 16,
    fontWeight: '700',
    color: '#77909D',
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  buttonHalf: {
    flex: 0.48,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.cardBg,
    marginBottom: 20,
  },
});
