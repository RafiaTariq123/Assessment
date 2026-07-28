import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

export function ProgressBar({
  current = 0,
  total = 100,
  height = 24,
  fillColor = '#FF2A85',
  trackColor = '#202F36',
  textColor = '#77909D',
  showText = true,
  style,
}) {
  const percentage = Math.min(100, Math.max(0, (current / total) * 100));
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: percentage,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [percentage]);

  const widthInterpolate = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.track, { height, backgroundColor: trackColor, borderRadius: height / 2 }, style]}>
      <Animated.View
        style={[
          styles.fill,
          {
            height,
            backgroundColor: fillColor,
            borderRadius: height / 2,
            width: widthInterpolate,
          },
        ]}
      />
      {showText && (
        <View style={styles.textOverlay}>
          <Text style={[styles.progressText, { color: textColor }]}>
            <Text style={{ color: '#FFFFFF', fontWeight: '800' }}>{current}</Text> / {total}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
  textOverlay: {
    position: 'absolute',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
