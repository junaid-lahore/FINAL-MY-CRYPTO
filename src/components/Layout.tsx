import { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import { useIsMobile, useIsTouchDevice } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const isMobile = useIsMobile();
  const isTouchDevice = useIsTouchDevice();

  return (
    <div
      className={cn(
        "min-h-screen bg-futuristic-dark text-futuristic-text",
        // Enhanced touch targets for touch devices
        isTouchDevice && "touch-manipulation",
        // Prevent zooming on double tap for iOS
        isMobile && "touch-action-manipulation",
      )}
    >
      <Navigation />
      <main
        className={cn(
          "flex-1",
          // Mobile-specific spacing and layout
          isMobile && "pb-safe-bottom",
        )}
      >
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
