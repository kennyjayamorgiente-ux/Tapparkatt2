import { View, type ViewProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';
import { Spacing, BorderRadius, Shadows } from '@/constants/theme';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  variant?: 'default' | 'secondary' | 'tertiary' | 'card' | 'elevated';
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  margin?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
};

export function ThemedView({ 
  style, 
  lightColor, 
  darkColor, 
  variant = 'default',
  padding,
  margin,
  borderRadius,
  shadow,
  ...otherProps 
}: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');
  const secondaryBackground = useThemeColor({}, 'backgroundSecondary');
  const tertiaryBackground = useThemeColor({}, 'backgroundTertiary');

  const getBackgroundColor = () => {
    switch (variant) {
      case 'secondary': return secondaryBackground;
      case 'tertiary': return tertiaryBackground;
      case 'card':
      case 'elevated': return backgroundColor;
      default: return backgroundColor;
    }
  };

  const getPadding = () => {
    if (!padding || padding === 'none') return undefined;
    return Spacing[padding];
  };

  const getMargin = () => {
    if (!margin || margin === 'none') return undefined;
    return Spacing[margin];
  };

  const getBorderRadius = () => {
    if (!borderRadius || borderRadius === 'none') return undefined;
    return BorderRadius[borderRadius];
  };

  const getShadow = () => {
    if (!shadow || shadow === 'none') return undefined;
    return Shadows[shadow];
  };

  return (
    <View 
      style={[
        { 
          backgroundColor: getBackgroundColor(),
          padding: getPadding(),
          margin: getMargin(),
          borderRadius: getBorderRadius(),
        },
        getShadow(),
        style
      ]} 
      {...otherProps} 
    />
  );
}
