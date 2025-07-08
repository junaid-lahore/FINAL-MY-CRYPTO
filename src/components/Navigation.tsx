import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";
import { MobileNav } from "@/components/ui/mobile-nav";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const location = useLocation();
  const isMobile = useIsMobile();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Market", path: "/market" },
    { name: "Trade", path: "/trade" },
    { name: "Learn", path: "/learn" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActivePath = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="sticky top-0 z-50 bg-futuristic-black/95 backdrop-blur-xl border-b border-futuristic-cyan/20 shadow-lg shadow-futuristic-cyan/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo - Mobile optimized */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="relative">
                <TrendingUp
                  className={cn(
                    "text-futuristic-cyan group-hover:rotate-12 group-hover:scale-110 transition-all duration-300",
                    isMobile ? "h-7 w-7" : "h-8 w-8",
                  )}
                />
                <div className="absolute inset-0 bg-futuristic-cyan/30 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 neon-glow"></div>
              </div>
              <span
                className={cn(
                  "font-bold text-futuristic-text group-hover:neon-text transition-all duration-300",
                  isMobile ? "text-lg" : "text-xl",
                )}
              >
                MY CRYPTO
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4 lg:space-x-6 xl:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "px-3 py-2 lg:px-4 lg:py-2 rounded-lg text-sm font-medium transition-all duration-300 min-h-[44px] flex items-center",
                    isActivePath(link.path)
                      ? "text-futuristic-cyan bg-futuristic-cyan/10 shadow-md shadow-futuristic-cyan/20 border border-futuristic-cyan/30"
                      : "text-futuristic-text-muted hover:text-futuristic-cyan hover:bg-futuristic-cyan/5 hover:shadow-sm hover:shadow-futuristic-cyan/10 border border-transparent",
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-3">
            <Link to="/signin">
              <Button
                variant="outline"
                size="sm"
                className="h-9 px-4 lg:h-10 lg:px-6 border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10 hover:border-futuristic-cyan hover:shadow-md hover:shadow-futuristic-cyan/20 transition-all duration-300 active:scale-95"
              >
                Sign In
              </Button>
            </Link>
            <Link to="/signup">
              <Button
                size="sm"
                className="h-9 px-4 lg:h-10 lg:px-6 bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark font-medium futuristic-button transition-all duration-300 active:scale-95"
              >
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
