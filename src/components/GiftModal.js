import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
} from 'react-native';
import { COLORS } from '../theme/colors';
import { AnimatedButton } from './AnimatedButton';

export function GiftModal({ visible, onClose, gems = 131, onSendGift }) {
  const slideAnim = useRef(new Animated.Value(300)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 65,
          friction: 9,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      slideAnim.setValue(300);
      fadeAnim.setValue(0);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]}>
          <TouchableWithoutFeedback>
            <Animated.View
              style={[
                styles.sheetContainer,
                { transform: [{ translateY: slideAnim }] },
              ]}
            >
              {/* Top Drag Handle */}
              <View style={styles.dragHandle} />

              {/* Top Right Gems Counter Badge */}
              <View style={styles.gemsBadgeRow}>
                <View style={styles.gemsBadge}>
                  <Text style={styles.gemIcon}>💎</Text>
                  <Text style={styles.gemsText}>{gems}</Text>
                </View>
              </View>

              {/* Title */}
              <Text style={styles.modalTitle}>Send a gift to Jawad!</Text>

              {/* Speech Bubble Container */}
              <View style={styles.bubbleRow}>
                <View style={styles.speechBubble}>
                  <Text style={styles.potionIcon}>🧪</Text>
                  <Text style={styles.bubbleText}>
                    Hi Jawad Zaheer, here’s an XP Boost for you!
                  </Text>
                  {/* Speech Tail */}
                  <View style={styles.speechTail} />
                </View>

                {/* Receiver Avatar */}
                <View style={styles.avatarBadge}>
                  <Text style={styles.avatarEmoji}>👩‍🏫</Text>
                </View>
              </View>

              {/* Primary Action Button */}
              <View style={styles.actionButtonContainer}>
                <AnimatedButton
                  type="primary"
                  onPress={onSendGift}
                  innerStyle={{ paddingVertical: 16 }}
                >
                  <View style={styles.buttonContentRow}>
                    <Text style={styles.buttonTextPrimary}>SEND FOR </Text>
                    <Text style={{ fontSize: 16, marginRight: 4 }}>💎</Text>
                    <Text style={styles.buttonTextPrimary}>20</Text>
                  </View>
                </AnimatedButton>
              </View>

              {/* Secondary No Thanks Button */}
              <TouchableOpacity
                style={styles.noThanksButton}
                onPress={onClose}
                activeOpacity={0.7}
              >
                <Text style={styles.noThanksText}>NO THANKS</Text>
              </TouchableOpacity>
            </Animated.View>
          </TouchableWithoutFeedback>
        </Animated.View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: COLORS.darkBg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
    borderTopWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.modalHandle,
    alignSelf: 'center',
    marginBottom: 8,
  },
  gemsBadgeRow: {
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  gemsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.darkBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  gemIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  gemsText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1CB0F6',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.textWhite,
    textAlign: 'center',
    marginBottom: 28,
  },
  bubbleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    paddingRight: 8,
  },
  speechBubble: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.speechBubbleBg,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: COLORS.speechBubbleBorder,
    position: 'relative',
    marginRight: 12,
  },
  potionIcon: {
    fontSize: 34,
    marginRight: 12,
  },
  bubbleText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textWhite,
    lineHeight: 22,
  },
  speechTail: {
    position: 'absolute',
    right: -8,
    top: '50%',
    marginTop: -6,
    width: 0,
    height: 0,
    borderTopWidth: 6,
    borderTopColor: 'transparent',
    borderBottomWidth: 6,
    borderBottomColor: 'transparent',
    borderLeftWidth: 8,
    borderLeftColor: COLORS.speechBubbleBg,
  },
  avatarBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFA3D7',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.speechBubbleBorder,
  },
  avatarEmoji: {
    fontSize: 28,
  },
  actionButtonContainer: {
    marginBottom: 16,
  },
  buttonContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonTextPrimary: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.8,
  },
  noThanksButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  noThanksText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1CB0F6',
    letterSpacing: 0.8,
  },
});
