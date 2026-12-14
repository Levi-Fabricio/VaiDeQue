import { useState, type ReactNode } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme/tokens';

interface ActionButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'onDark';
  disabled?: boolean;
  icon?: ReactNode;
}

/** Botão estilizado com feedback tátil de escala e cores do VaiDeQuê?. */
export function ActionButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  icon,
}: ActionButtonProps) {
  const [scale] = useState(() => new Animated.Value(1));

  function animateTo(toValue: number) {
    Animated.spring(scale, {
      toValue,
      speed: 40,
      bounciness: 4,
      useNativeDriver: true,
    }).start();
  }

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={onPress}
        onPressIn={() => {
          if (!disabled) animateTo(0.97);
        }}
        onPressOut={() => {
          if (!disabled) animateTo(1);
        }}
        style={({ pressed }) => [
          styles.base,
          styles[variant],
          disabled && styles.disabled,
          pressed && !disabled && styles.pressed,
        ]}
      >
        <View style={styles.content}>
          <Text
            style={[styles.label, styles[`${variant}Label`], disabled && styles.disabledLabel]}
          >
            {title}
          </Text>
          {icon}
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 50,
    borderRadius: radius.md,
    paddingHorizontal: 18,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.primarySoft,
  },
  outline: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  onDark: {
    backgroundColor: colors.white,
  },
  disabled: {
    backgroundColor: colors.progressTrack,
  },
  pressed: {
    opacity: 0.9,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
  },
  primaryLabel: {
    color: colors.white,
  },
  secondaryLabel: {
    color: colors.primary,
  },
  outlineLabel: {
    color: colors.textPrimary,
  },
  onDarkLabel: {
    color: colors.brandCardDark,
  },
  disabledLabel: {
    color: colors.textMuted,
  },
});
