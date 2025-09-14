import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Typography, Spacing, BorderRadius } from '@/constants/theme';

export type BadgeProps = {
  text: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
};

export function Badge({
  text,
  variant = 'default',
  size = 'md',
  children,
}: BadgeProps) {
  const primaryColor = useThemeColor({}, 'primary');
  const successColor = useThemeColor({}, 'success');
  const warningColor = useThemeColor({}, 'warning');
  const errorColor = useThemeColor({}, 'error');
  const infoColor = useThemeColor({}, 'info');
  const textColor = useThemeColor({}, 'text');
  const textInverseColor = useThemeColor({}, 'textInverse');
  const borderColor = useThemeColor({}, 'border');

  const getBadgeStyle = () => {
    const sizeStyles = {
      sm: {
        paddingHorizontal: Spacing.xs,
        paddingVertical: 2,
        borderRadius: BorderRadius.sm,
      },
      md: {
        paddingHorizontal: Spacing.sm,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.md,
      },
      lg: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.lg,
      },
    };

    const variantStyles = {
      default: {
        backgroundColor: primaryColor,
        borderWidth: 0,
      },
      success: {
        backgroundColor: successColor,
        borderWidth: 0,
      },
      warning: {
        backgroundColor: warningColor,
        borderWidth: 0,
      },
      error: {
        backgroundColor: errorColor,
        borderWidth: 0,
      },
      info: {
        backgroundColor: infoColor,
        borderWidth: 0,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: primaryColor,
      },
    };

    return {
      ...sizeStyles[size],
      ...variantStyles[variant],
      alignSelf: 'flex-start' as const,
    };
  };

  const getTextStyle = () => {
    const sizeStyles = {
      sm: {
        fontSize: Typography.fontSize.xs,
        fontWeight: Typography.fontWeight.medium,
      },
      md: {
        fontSize: Typography.fontSize.sm,
        fontWeight: Typography.fontWeight.semiBold,
      },
      lg: {
        fontSize: Typography.fontSize.base,
        fontWeight: Typography.fontWeight.semiBold,
      },
    };

    const variantStyles = {
      default: { color: textInverseColor },
      success: { color: textInverseColor },
      warning: { color: textInverseColor },
      error: { color: textInverseColor },
      info: { color: textInverseColor },
      outline: { color: primaryColor },
    };

    return {
      ...sizeStyles[size],
      ...variantStyles[variant],
      textAlign: 'center' as const,
    };
  };

  return (
    <View style={getBadgeStyle()}>
      {children || <Text style={getTextStyle()}>{text}</Text>}
    </View>
  );
}

