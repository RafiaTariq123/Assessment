import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { COLORS } from '../theme/colors';

export function BottomNavBar({ activeTab = 'quests', onSelectTab }) {
  const tabs = [
    { id: 'home', icon: '🏠' },
    { id: 'quests', icon: '🤹', activeIcon: '🎯' }, // Chest / Quests active
    { id: 'puzzle', icon: '🧩' },
    { id: 'shield', icon: '🛡️' },
    { id: 'heart', icon: '💗', badge: true },
    { id: 'more', icon: '🟣' },
  ];

  return (
    <View style={styles.navBarContainer}>
      <View style={styles.tabsRow}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tabButton, isActive && styles.activeTabBorder]}
              onPress={() => onSelectTab && onSelectTab(tab.id)}
              activeOpacity={0.7}
            >
              <View style={styles.iconWrapper}>
                <Text style={[styles.tabIcon, isActive && styles.activeTabIcon]}>
                  {tab.id === 'quests' ? '📦' : tab.icon}
                </Text>
                {tab.badge && <View style={styles.badgeDot} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
      {/* iOS Home Indicator Bar */}
      <View style={styles.homeIndicatorWrapper}>
        <View style={styles.homeIndicator} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navBarContainer: {
    backgroundColor: COLORS.darkBg,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
    paddingTop: 8,
    paddingBottom: 6,
  },
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  tabButton: {
    padding: 8,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabBorder: {
    borderWidth: 2,
    borderColor: '#1CB0F6',
    backgroundColor: '#182B36',
  },
  iconWrapper: {
    position: 'relative',
  },
  tabIcon: {
    fontSize: 24,
    opacity: 0.8,
  },
  activeTabIcon: {
    opacity: 1,
  },
  badgeDot: {
    position: 'absolute',
    top: -2,
    right: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF4B4B',
  },
  homeIndicatorWrapper: {
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 4,
  },
  homeIndicator: {
    width: 134,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
    opacity: 0.8,
  },
});
