/**
 * Enhanced theme system with modern colors, typography, and spacing
 * Designed for optimal user experience and accessibility
 */

import { Platform } from 'react-native';

// Primary brand colors
const primaryColor = '#8B0000'; // Deep red (enhanced from #800000)
const primaryLight = '#A52A2A';
const primaryDark = '#660000';

// Secondary colors
const secondaryColor = '#1E40AF'; // Blue
const accentColor = '#059669'; // Green

// Neutral colors
const gray50 = '#F9FAFB';
const gray100 = '#F3F4F6';
const gray200 = '#E5E7EB';
const gray300 = '#D1D5DB';
const gray400 = '#9CA3AF';
const gray500 = '#6B7280';
const gray600 = '#4B5563';
const gray700 = '#374151';
const gray800 = '#1F2937';
const gray900 = '#111827';

// Status colors
const successColor = '#10B981';
const warningColor = '#F59E0B';
const errorColor = '#EF4444';
const infoColor = '#3B82F6';

const tintColorLight = primaryColor;
const tintColorDark = '#fff';

export const Colors = {
  light: {
    // Text colors
    text: gray900,
    textSecondary: gray600,
    textMuted: gray500,
    textInverse: '#FFFFFF',
    
    // Background colors
    background: '#FFFFFF',
    backgroundSecondary: gray50,
    backgroundTertiary: gray100,
    
    // Brand colors
    primary: primaryColor,
    primaryLight: primaryLight,
    primaryDark: primaryDark,
    secondary: secondaryColor,
    accent: accentColor,
    
    // Status colors
    success: successColor,
    warning: warningColor,
    error: errorColor,
    info: infoColor,
    
    // UI colors
    tint: tintColorLight,
    icon: gray500,
    tabIconDefault: gray400,
    tabIconSelected: tintColorLight,
    border: gray200,
    borderLight: gray100,
    shadow: 'rgba(0, 0, 0, 0.1)',
    
    // Parking status colors
    available: '#10B981',
    occupied: '#EF4444',
    reserved: '#F59E0B',
    maintenance: '#6B7280',
  },
  dark: {
    // Text colors
    text: '#FFFFFF',
    textSecondary: gray300,
    textMuted: gray400,
    textInverse: gray900,
    
    // Background colors
    background: gray900,
    backgroundSecondary: gray800,
    backgroundTertiary: gray700,
    
    // Brand colors
    primary: primaryLight,
    primaryLight: primaryColor,
    primaryDark: primaryDark,
    secondary: '#60A5FA',
    accent: '#34D399',
    
    // Status colors
    success: '#34D399',
    warning: '#FBBF24',
    error: '#F87171',
    info: '#60A5FA',
    
    // UI colors
    tint: tintColorDark,
    icon: gray400,
    tabIconDefault: gray500,
    tabIconSelected: tintColorDark,
    border: gray700,
    borderLight: gray600,
    shadow: 'rgba(0, 0, 0, 0.3)',
    
    // Parking status colors
    available: '#34D399',
    occupied: '#F87171',
    reserved: '#FBBF24',
    maintenance: '#9CA3AF',
  },
};

// Typography system
export const Typography = {
  // Font families
  fontFamily: Platform.select({
    ios: {
      regular: 'System',
      medium: 'System',
      semiBold: 'System',
      bold: 'System',
    },
    android: {
      regular: 'Roboto',
      medium: 'Roboto-Medium',
      semiBold: 'Roboto-Medium',
      bold: 'Roboto-Bold',
    },
    default: {
      regular: 'System',
      medium: 'System',
      semiBold: 'System',
      bold: 'System',
    },
  }),
  
  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  
  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
    loose: 1.8,
  },
  
  // Font weights
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
    extraBold: '800' as const,
  },
};

// Spacing system
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
  '4xl': 96,
};

// Border radius
export const BorderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
};

// Shadows
export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

// Legacy Fonts export for backward compatibility
export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'System',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'System',
    serif: 'serif',
    rounded: 'System',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
