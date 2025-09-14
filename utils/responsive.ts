/**
 * Responsive utility functions for handling different screen sizes
 * Provides consistent sizing across devices
 */

import { Dimensions, PixelRatio, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions (iPhone 12/13/14 as reference)
const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

// Device type detection
export const isTablet = () => {
  const pixelDensity = PixelRatio.get();
  const adjustedWidth = SCREEN_WIDTH * pixelDensity;
  const adjustedHeight = SCREEN_HEIGHT * pixelDensity;
  
  if (pixelDensity < 2 && (adjustedWidth >= 1000 || adjustedHeight >= 1000)) {
    return true;
  }
  
  return adjustedWidth >= 1920 && adjustedHeight >= 1080;
};

export const isSmallScreen = () => SCREEN_WIDTH < 375;
export const isLargeScreen = () => SCREEN_WIDTH > 414;

// Responsive scaling functions
export const scaleWidth = (size: number) => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

export const scaleHeight = (size: number) => {
  return (SCREEN_HEIGHT / BASE_HEIGHT) * size;
};

export const scaleFont = (size: number) => {
  const scale = Math.min(SCREEN_WIDTH / BASE_WIDTH, SCREEN_HEIGHT / BASE_HEIGHT);
  const newSize = size * scale;
  
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  }
};

// Responsive dimensions
export const responsiveDimensions = {
  // Screen dimensions
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,
  
  // Responsive frame sizes
  qrFrameSize: Math.min(SCREEN_WIDTH * 0.8, 400),
  modalWidth: Math.min(SCREEN_WIDTH * 0.9, 400),
  modalHeight: Math.min(SCREEN_HEIGHT * 0.85, 600),
  
  // Responsive spacing
  padding: {
    xs: scaleWidth(4),
    sm: scaleWidth(8),
    md: scaleWidth(16),
    lg: scaleWidth(24),
    xl: scaleWidth(32),
  },
  
  // Responsive font sizes
  fontSize: {
    xs: scaleFont(12),
    sm: scaleFont(14),
    base: scaleFont(16),
    lg: scaleFont(18),
    xl: scaleFont(20),
    '2xl': scaleFont(24),
    '3xl': scaleFont(30),
    '4xl': scaleFont(36),
  },
  
  // Responsive border radius
  borderRadius: {
    sm: scaleWidth(4),
    md: scaleWidth(8),
    lg: scaleWidth(12),
    xl: scaleWidth(16),
    '2xl': scaleWidth(24),
    full: 9999,
  },
};

// Breakpoints for responsive design
export const breakpoints = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
};

// Get current breakpoint
export const getCurrentBreakpoint = () => {
  if (SCREEN_WIDTH >= breakpoints.xl) return 'xl';
  if (SCREEN_WIDTH >= breakpoints.lg) return 'lg';
  if (SCREEN_WIDTH >= breakpoints.md) return 'md';
  if (SCREEN_WIDTH >= breakpoints.sm) return 'sm';
  return 'xs';
};

// Responsive grid columns
export const getGridColumns = () => {
  const breakpoint = getCurrentBreakpoint();
  
  switch (breakpoint) {
    case 'xl':
    case 'lg':
      return 3; // 3 columns for large screens
    case 'md':
      return 2; // 2 columns for medium screens
    default:
      return 1; // 1 column for small screens
  }
};

// Responsive card width
export const getCardWidth = (columns: number = 1) => {
  const totalPadding = responsiveDimensions.padding.md * 2;
  const availableWidth = SCREEN_WIDTH - totalPadding;
  const gap = responsiveDimensions.padding.sm;
  const totalGap = gap * (columns - 1);
  
  return (availableWidth - totalGap) / columns;
};

// Platform-specific adjustments
export const platformAdjustments = {
  ios: {
    statusBarHeight: 44,
    homeIndicatorHeight: 34,
  },
  android: {
    statusBarHeight: 24,
    navigationBarHeight: 48,
  },
};

export default {
  isTablet,
  isSmallScreen,
  isLargeScreen,
  scaleWidth,
  scaleHeight,
  scaleFont,
  responsiveDimensions,
  breakpoints,
  getCurrentBreakpoint,
  getGridColumns,
  getCardWidth,
  platformAdjustments,
};
