import { StyleSheet, Text, type TextProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';
import { Typography, Spacing } from '@/constants/theme';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link' | 'caption' | 'body' | 'heading' | 'display';
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
  weight?: 'normal' | 'medium' | 'semiBold' | 'bold' | 'extraBold';
  color?: 'primary' | 'secondary' | 'muted' | 'inverse' | 'success' | 'warning' | 'error' | 'info';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  size,
  weight,
  color = 'primary',
  ...rest
}: ThemedTextProps) {
  const textColor = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const secondaryColor = useThemeColor({}, 'textSecondary');
  const mutedColor = useThemeColor({}, 'textMuted');
  const inverseColor = useThemeColor({}, 'textInverse');
  const successColor = useThemeColor({}, 'success');
  const warningColor = useThemeColor({}, 'warning');
  const errorColor = useThemeColor({}, 'error');
  const infoColor = useThemeColor({}, 'info');

  const getColor = () => {
    switch (color) {
      case 'secondary': return secondaryColor;
      case 'muted': return mutedColor;
      case 'inverse': return inverseColor;
      case 'success': return successColor;
      case 'warning': return warningColor;
      case 'error': return errorColor;
      case 'info': return infoColor;
      default: return textColor;
    }
  };

  const getFontSize = () => {
    if (size) return Typography.fontSize[size];
    return undefined;
  };

  const getFontWeight = () => {
    if (weight) return Typography.fontWeight[weight];
    return undefined;
  };

  return (
    <Text
      style={[
        { 
          color: getColor(),
          fontSize: getFontSize(),
          fontWeight: getFontWeight(),
        },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        type === 'caption' ? styles.caption : undefined,
        type === 'body' ? styles.body : undefined,
        type === 'heading' ? styles.heading : undefined,
        type === 'display' ? styles.display : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: Typography.fontSize.base,
    lineHeight: Typography.fontSize.base * Typography.lineHeight.normal,
    fontWeight: Typography.fontWeight.normal,
  },
  defaultSemiBold: {
    fontSize: Typography.fontSize.base,
    lineHeight: Typography.fontSize.base * Typography.lineHeight.normal,
    fontWeight: Typography.fontWeight.semiBold,
  },
  title: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    lineHeight: Typography.fontSize['3xl'] * Typography.lineHeight.tight,
  },
  subtitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.semiBold,
    lineHeight: Typography.fontSize.xl * Typography.lineHeight.normal,
  },
  link: {
    fontSize: Typography.fontSize.base,
    lineHeight: Typography.fontSize.base * Typography.lineHeight.normal,
    fontWeight: Typography.fontWeight.medium,
    textDecorationLine: 'underline',
  },
  caption: {
    fontSize: Typography.fontSize.sm,
    lineHeight: Typography.fontSize.sm * Typography.lineHeight.normal,
    fontWeight: Typography.fontWeight.normal,
  },
  body: {
    fontSize: Typography.fontSize.base,
    lineHeight: Typography.fontSize.base * Typography.lineHeight.relaxed,
    fontWeight: Typography.fontWeight.normal,
  },
  heading: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.bold,
    lineHeight: Typography.fontSize['2xl'] * Typography.lineHeight.tight,
  },
  display: {
    fontSize: Typography.fontSize['4xl'],
    fontWeight: Typography.fontWeight.extraBold,
    lineHeight: Typography.fontSize['4xl'] * Typography.lineHeight.tight,
  },
});
