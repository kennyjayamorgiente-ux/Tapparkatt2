/**
 * Custom hook for responsive design utilities
 * Provides real-time screen size information and responsive calculations
 */

import { useState, useEffect } from 'react';
import { Dimensions, PixelRatio } from 'react-native';
import { responsiveDimensions, isTablet, isSmallScreen, isLargeScreen } from '@/utils/responsive';

export interface ResponsiveInfo {
  screenWidth: number;
  screenHeight: number;
  isTablet: boolean;
  isSmallScreen: boolean;
  isLargeScreen: boolean;
  orientation: 'portrait' | 'landscape';
  pixelDensity: number;
  responsiveDimensions: typeof responsiveDimensions;
}

export function useResponsive(): ResponsiveInfo {
  const [screenData, setScreenData] = useState(() => {
    const { width, height } = Dimensions.get('window');
    return {
      screenWidth: width,
      screenHeight: height,
      isTablet: isTablet(),
      isSmallScreen: isSmallScreen(),
      isLargeScreen: isLargeScreen(),
      orientation: width > height ? 'landscape' : 'portrait' as 'portrait' | 'landscape',
      pixelDensity: PixelRatio.get(),
      responsiveDimensions,
    };
  });

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setScreenData({
        screenWidth: window.width,
        screenHeight: window.height,
        isTablet: isTablet(),
        isSmallScreen: isSmallScreen(),
        isLargeScreen: isLargeScreen(),
        orientation: window.width > window.height ? 'landscape' : 'portrait',
        pixelDensity: PixelRatio.get(),
        responsiveDimensions,
      });
    });

    return () => subscription?.remove();
  }, []);

  return screenData;
}

// Hook for responsive font scaling
export function useResponsiveFont(baseSize: number): number {
  const { screenWidth, screenHeight } = useResponsive();
  const scale = Math.min(screenWidth / 390, screenHeight / 844); // iPhone 12/13/14 as base
  return Math.round(baseSize * scale);
}

// Hook for responsive spacing
export function useResponsiveSpacing(baseSpacing: number): number {
  const { screenWidth } = useResponsive();
  const scale = screenWidth / 390; // iPhone 12/13/14 as base
  return Math.round(baseSpacing * scale);
}

// Hook for responsive dimensions
export function useResponsiveDimensions() {
  const { screenWidth, screenHeight } = useResponsive();
  
  return {
    // Responsive frame sizes
    qrFrameSize: Math.min(screenWidth * 0.8, 400),
    modalWidth: Math.min(screenWidth * 0.9, 400),
    modalHeight: Math.min(screenHeight * 0.85, 600),
    
    // Responsive card dimensions
    cardWidth: (columns: number = 1) => {
      const totalPadding = responsiveDimensions.padding.md * 2;
      const availableWidth = screenWidth - totalPadding;
      const gap = responsiveDimensions.padding.sm;
      const totalGap = gap * (columns - 1);
      return (availableWidth - totalGap) / columns;
    },
    
    // Responsive grid columns
    gridColumns: () => {
      if (screenWidth >= 1200) return 3;
      if (screenWidth >= 768) return 2;
      return 1;
    },
  };
}

export default useResponsive;

