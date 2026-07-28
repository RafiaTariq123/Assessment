import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableWithoutFeedback } from 'react-native';
import { COLORS } from '../theme/colors';
import { AnimatedButton } from './AnimatedButton';

export const NUDGE_OPTIONS = [
  { id: 'muscle', emoji: '💪', text: "Hi Jawad, let's crush this quest!" },
  { id: 'finger', emoji: '☝️', text: "Hi Jawad, time to complete some lessons!" },
  { id: 'wave', emoji: '👋', text: "Hi Jawad, keep up the awesome work!" },
  { id: 'star', emoji: '⭐', text: "Hi Jawad, let's reach the goal together!" },
];

export function NudgeModal({
  visible,
  onClose,
  onSend,
  friendName = 'Jawad',
  selectedOption = NUDGE_OPTIONS[0],
  onSelectOption,
}) {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <View style={styles.sheetContainer}>
              {/* Top Handle Bar */}
              <View style={styles.handleBar} />

              {/* Title */}
              <Text style={styles.sheetTitle}>Welcome {friendName}</Text>

              {/* Speech Bubble Preview */}
              <View style={styles.speechBubbleRow}>
                <View style={styles.speechBubbleContainer}>
                  <View style={styles.speechBubble}>
                    <Text style={styles.bubbleEmoji}>{selectedOption.emoji}</Text>
                    <Text style={styles.speechText}>{selectedOption.text}</Text>
                  </View>
                  {/* Tail Pointer */}
                  <View style={styles.speechPointer} />
                </View>

                {/* Friend Avatar Circle matching Image 2 */}
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarEmoji}>👩‍🏫</Text>
                </View>
              </View>

              {/* Crisp Nudge Option Cards */}
              <View style={styles.emojiGrid}>
                {NUDGE_OPTIONS.map((item) => {
                  const isSelected = selectedOption.id === item.id;
                  return (
                    <TouchableWithoutFeedback
                      key={item.id}
                      onPress={() => onSelectOption(item)}
                    >
                      <View
                        style={[
                          styles.emojiCard,
                          isSelected && styles.selectedEmojiCard,
                        ]}
                      >
                        <Text style={styles.gridEmoji}>{item.emoji}</Text>
                      </View>
                    </TouchableWithoutFeedback>
                  );
                })}
              </View>

              {/* Send Button */}
              <AnimatedButton
                title={`SEND TO ${friendName.toUpperCase()}!`}
                backgroundColor={COLORS.primaryCyan}
                darkColor={COLORS.darkCyan}
                textColor="#FFFFFF"
                height={54}
                onPress={onSend}
              />
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: '#131F24',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 36,
    borderTopWidth: 1,
    borderTopColor: '#202F36',
  },
  handleBar: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#37464F',
    alignSelf: 'center',
    marginBottom: 16,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: -0.3,
  },
  speechBubbleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  speechBubbleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  speechBubble: {
    flex: 1,
    backgroundColor: '#18252C',
    borderWidth: 2,
    borderColor: '#202F36',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  speechPointer: {
    width: 0,
    height: 0,
    borderTopWidth: 6,
    borderTopColor: 'transparent',
    borderBottomWidth: 6,
    borderBottomColor: 'transparent',
    borderLeftWidth: 8,
    borderLeftColor: '#18252C',
    marginLeft: -1,
    marginRight: 4,
  },
  bubbleEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  speechText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 22,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFA3D7',
    borderWidth: 3,
    borderColor: '#FF7DB7',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  avatarEmoji: {
    fontSize: 28,
  },
  emojiGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  emojiCard: {
    flex: 1,
    height: 72,
    backgroundColor: '#18252C',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#202F36',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  selectedEmojiCard: {
    borderColor: '#1CB0F6',
    backgroundColor: '#132836',
  },
  gridEmoji: {
    fontSize: 36,
  },
});
