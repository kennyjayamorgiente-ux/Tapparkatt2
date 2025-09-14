import React from 'react';
import { View, StyleSheet, type ViewProps, TouchableOpacity } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Spacing, BorderRadius, Shadows } from '@/constants/theme';

export type CardProps = ViewProps & {
  variant?: 'default' | 'elevated' | 'outlined' | 'filled';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  pressable?: boolean;
  onPress?: () => void;
  children: React.ReactNode;
};

export function Card({
  variant = 'default',
  padding = 'md',
  pressable = false,
  onPress,
  style,
  children,
  ...props
}: CardProps) {
  const backgroundColor = useThemeColor({}, 'background');
  const backgroundSecondary = useThemeColor({}, 'backgroundSecondary');
  const borderColor = useThemeColor({}, 'border');

  const getCardStyle = () => {
    const baseStyle = {
      borderRadius: BorderRadius.lg,
    };

    const variantStyles = {
      default: {
        backgroundColor,
        ...Shadows.sm,
      },
      elevated: {
        backgroundColor,
        ...Shadows.md,
      },
      outlined: {
        backgroundColor,
        borderWidth: 1,
        borderColor,
      },
      filled: {
        backgroundColor: backgroundSecondary,
      },
    };

    const paddingStyles = {
      none: { padding: 0 },
      sm: { padding: Spacing.sm },
      md: { padding: Spacing.md },
      lg: { padding: Spacing.lg },
    };

    return {
      ...baseStyle,
      ...variantStyles[variant],
      ...paddingStyles[padding],
    };
  };

  if (pressable && onPress) {
    return (
      <TouchableOpacity
        style={[getCardStyle(), style]}
        onPress={onPress}
        activeOpacity={0.8}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[getCardStyle(), style]} {...props}>
      {children}
    </View>
  );
}

