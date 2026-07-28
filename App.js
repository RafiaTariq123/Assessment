import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { COLORS } from './src/theme/colors';
import { HeaderQuest } from './src/components/HeaderQuest';
import { FriendsQuest } from './src/components/FriendsQuest';
import { DailyQuests } from './src/components/DailyQuests';
import { NudgeModal, NUDGE_OPTIONS } from './src/components/NudgeModal';
import { GiftModal } from './src/components/GiftModal';
import { BottomNavBar } from './src/components/BottomNavBar';
import { FloatingToast } from './src/components/FloatingToast';

export default function App() {
  const [userGems, setUserGems] = useState(131);
  const [nudgeSent, setNudgeSent] = useState(false);
  const [giftSent, setGiftSent] = useState(false);
  const [selectedNudge, setSelectedNudge] = useState(NUDGE_OPTIONS[0]);
  const [showNudgeModal, setShowNudgeModal] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [activeTab, setActiveTab] = useState('quests');
  const [toastMessage, setToastMessage] = useState(null);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleSendNudge = () => {
    setShowNudgeModal(false);
    setNudgeSent(true);
    triggerToast(`🎉 Nudge sent to Jawad! ${selectedNudge.emoji}`);
  };

  const handleSendGift = () => {
    if (userGems >= 20) {
      setUserGems((prev) => prev - 20);
      setShowGiftModal(false);
      setGiftSent(true);
      triggerToast('🎉 XP Boost sent to Jawad! 🧪 (-20 Gems)');
    } else {
      triggerToast('⚠️ Not enough gems!');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.pinkHeader} />

      {/* Floating Micro-Animation Toast Notification */}
      <FloatingToast message={toastMessage} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header - May Quest */}
        <HeaderQuest progress={14} total={30} />

        {/* Friends Quest Section */}
        <FriendsQuest
          friendName="Jawad Zaheer"
          nudgeSent={nudgeSent}
          giftSent={giftSent}
          onPressNudge={() => {
            if (!nudgeSent) {
              setShowNudgeModal(true);
            }
          }}
          onPressGift={() => {
            if (!giftSent) {
              setShowGiftModal(true);
            }
          }}
        />

        {/* Daily Quests Section */}
        <DailyQuests />
      </ScrollView>

      {/* Bottom 6-Tab Nav Bar */}
      <BottomNavBar activeTab={activeTab} onTabPress={(tab) => setActiveTab(tab)} />

      {/* Interactive Nudge Bottom Sheet Modal */}
      <NudgeModal
        visible={showNudgeModal}
        onClose={() => setShowNudgeModal(false)}
        onSend={handleSendNudge}
        friendName="Jawad"
        selectedOption={selectedNudge}
        onSelectOption={(opt) => setSelectedNudge(opt)}
      />

      {/* Interactive Gift Bottom Sheet Modal */}
      <GiftModal
        visible={showGiftModal}
        onClose={() => setShowGiftModal(false)}
        onSendGift={handleSendGift}
        friendName="Jawad Zaheer"
        gems={userGems}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.darkBg,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
});
