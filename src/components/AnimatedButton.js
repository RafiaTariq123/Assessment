import React, { useRef } from 'react';
import { TouchableWithoutFeedback, Animated, StyleSheet, Text, View } from 'react-native';

export function AnimatedButton({
  children,
  onPress,
  style,
  innerStyle,
  textStyle,
  title,
  icon,
  type = 'primary', // 'primary' (cyan filled), 'outline' (dark card border), 'disabled'
  depth = 4,
  disabled = false,
}) {
  const animatedValue = useRef(new Animated.Value(0)).current;

  const handlePressIn = () => {
    if (disabled) return;
    Animated.spring(animatedValue, {
      toValue: depth,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    if (disabled) return;
    Animated.spring(animatedValue, {
      toValue: 0,
      useNativeDriver: true,
      speed: 40,
      bounciness: 6,
    }).start();
  };

  const getColors = () => {
    if (disabled) {
      return {
        bg: '#18252C',
        shadow: '#131F24',
        border: '#202F36',
        text: '#52656F',
      };
    }
    if (type === 'primary') {
      return {
        bg: '#1CB0F6',
        shadow: '#1899D6',
        border: 'transparent',
        text: '#FFFFFF',
      };
    }
    if (type === 'outline') {
      return {
        bg: '#131F24',
        shadow: '#202F36',
        border: '#37464F',
        text: '#FFFFFF',
      };
    }
    return {
      bg: '#1CB0F6',
      shadow: '#1899D6',
      border: 'transparent',
      text: '#FFFFFF',
    };
  };

  const colors = getColors();

  return (
    <TouchableWithoutFeedback
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={disabled ? undefined : onPress}
      activeOpacity={1}
    >
      <View
        style={[
          styles.outerContainer,
          {
            backgroundColor: colors.shadow,
            borderRadius: 16,
            paddingBottom: depth,
          },
          style,
        ]}
      >
        <Animated.View
          style={[
            styles.innerContainer,
            {
              backgroundColor: colors.bg,
              borderColor: colors.border,
              borderWidth: colors.border !== 'transparent' ? 2 : 0,
              transform: [{ translateY: animatedValue }],
            },
            innerStyle,
          ]}
        >
          {icon ? <View style={styles.iconContainer}>{icon}</View> : null}
          {title ? (
            <Text style={[styles.buttonText, { color: colors.text }, textStyle]}>
              {title}
            </Text>
          ) : (
            children
          )}
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    overflow: 'hidden',
  },
  innerContainer: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: 8,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});
