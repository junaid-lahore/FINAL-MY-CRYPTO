import { useState, useEffect } from "react";

// Mobile-first responsive breakpoints
export const breakpoints = {
  xs: "(min-width: 0px)",
  sm: "(min-width: 640px)",
  md: "(min-width: 768px)",
  lg: "(min-width: 1024px)",
  xl: "(min-width: 1280px)",
  "2xl": "(min-width: 1536px)",
  // Mobile-specific breakpoints
  mobile: "(max-width: 767px)",
  tablet: "(min-width: 768px) and (max-width: 1023px)",
  desktop: "(min-width: 1024px)",
  // Touch device detection
  touch: "(hover: none) and (pointer: coarse)",
} as const;

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    // Set initial value
    setMatches(mediaQuery.matches);

    // Create event listener
    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Add listener
    mediaQuery.addEventListener("change", handler);

    // Cleanup
    return () => mediaQuery.removeEventListener("change", handler);
  }, [query]);

  return matches;
}

// Convenience hooks for common breakpoints
export const useIsMobile = () => useMediaQuery(breakpoints.mobile);
export const useIsTablet = () => useMediaQuery(breakpoints.tablet);
export const useIsDesktop = () => useMediaQuery(breakpoints.desktop);
export const useIsTouchDevice = () => useMediaQuery(breakpoints.touch);

// Hook for checking specific breakpoint
export const useBreakpoint = (breakpoint: keyof typeof breakpoints) => {
  return useMediaQuery(breakpoints[breakpoint]);
};

// Hook for responsive values
export function useResponsiveValue<T>(values: {
  mobile?: T;
  tablet?: T;
  desktop?: T;
  default: T;
}): T {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isDesktop = useIsDesktop();

  if (isMobile && values.mobile !== undefined) {
    return values.mobile;
  }

  if (isTablet && values.tablet !== undefined) {
    return values.tablet;
  }

  if (isDesktop && values.desktop !== undefined) {
    return values.desktop;
  }

  return values.default;
}
