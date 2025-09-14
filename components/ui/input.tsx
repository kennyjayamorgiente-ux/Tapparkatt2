import React, { useState } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  type TextInputProps,
  TouchableOpacity,
} from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Typography, Spacing, BorderRadius } from '@/constants/theme';

export type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  variant?: 'default' | 'filled' | 'outlined';
  size?: 'sm' | 'md' | 'lg';
};

export function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  onRightIconPress,
  variant = 'outlined',
  size = 'md',
  style,
  onFocus,
  onBlur,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const textColor = useThemeColor({}, 'text');
  const textSecondaryColor = useThemeColor({}, 'textSecondary');
  const textMutedColor = useThemeColor({}, 'textMuted');
  const errorColor = useThemeColor({}, 'error');
  const primaryColor = useThemeColor({}, 'primary');
  const borderColor = useThemeColor({}, 'border');
  const backgroundSecondary = useThemeColor({}, 'backgroundSecondary');
  const backgroundTertiary = useThemeColor({}, 'backgroundTertiary');

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const getContainerStyle = () => {
    const baseStyle = {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      borderRadius: BorderRadius.md,
      borderWidth: variant === 'outlined' ? 1 : 0,
    };

    const sizeStyles = {
      sm: {
        paddingHorizontal: Spacing.sm,
        paddingVertical: Spacing.xs,
        minHeight: 36,
      },
      md: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        minHeight: 44,
      },
      lg: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        minHeight: 52,
      },
    };

    const variantStyles = {
      default: {
        backgroundColor: 'transparent',
        borderColor: isFocused ? primaryColor : borderColor,
      },
      filled: {
        backgroundColor: backgroundSecondary,
        borderColor: isFocused ? primaryColor : 'transparent',
      },
      outlined: {
        backgroundColor: 'transparent',
        borderColor: error ? errorColor : isFocused ? primaryColor : borderColor,
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
    };
  };

  const getInputStyle = () => {
    const sizeStyles = {
      sm: {
        fontSize: Typography.fontSize.sm,
        lineHeight: Typography.fontSize.sm * Typography.lineHeight.normal,
      },
      md: {
        fontSize: Typography.fontSize.base,
        lineHeight: Typography.fontSize.base * Typography.lineHeight.normal,
      },
      lg: {
        fontSize: Typography.fontSize.lg,
        lineHeight: Typography.fontSize.lg * Typography.lineHeight.normal,
      },
    };

    return {
      flex: 1,
      color: textColor,
      ...sizeStyles[size],
    };
  };

  const getLabelStyle = () => ({
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: error ? errorColor : textSecondaryColor,
    marginBottom: Spacing.xs,
  });

  const getHelperTextStyle = () => ({
    fontSize: Typography.fontSize.xs,
    color: error ? errorColor : textMutedColor,
    marginTop: Spacing.xs,
  });

  return (
    <View style={styles.container}>
      {label && <Text style={getLabelStyle()}>{label}</Text>}
      
      <View style={getContainerStyle()}>
        {leftIcon && (
          <View style={styles.leftIcon}>
            {leftIcon}
          </View>
        )}
        
        <TextInput
          style={[getInputStyle(), style]}
          placeholderTextColor={textMutedColor}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
        
        {rightIcon && (
          <TouchableOpacity
            style={styles.rightIcon}
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      
      {(error || helperText) && (
        <Text style={getHelperTextStyle()}>
          {error || helperText}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  leftIcon: {
    marginRight: Spacing.sm,
  },
  rightIcon: {
    marginLeft: Spacing.sm,
    padding: Spacing.xs,
  },
});

