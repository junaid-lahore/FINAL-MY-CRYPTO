import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import {
  Menu,
  X,
  TrendingUp,
  Home,
  BarChart3,
  ArrowLeftRight,
  BookOpen,
  Users,
  Phone,
  LogIn,
  UserPlus,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavLink {
  name: string;
  path: string;
  icon: React.ComponentType<any>;
  description?: string;
}

const navLinks: NavLink[] = [
  { name: "Home", path: "/", icon: Home, description: "Dashboard overview" },
  {
    name: "Market",
    path: "/market",
    icon: BarChart3,
    description: "Live prices & charts",
  },
  {
    name: "Trade",
    path: "/trade",
    icon: ArrowLeftRight,
    description: "Buy & sell crypto",
  },
  {
    name: "Learn",
    path: "/learn",
    icon: BookOpen,
    description: "Educational resources",
  },
  {
    name: "About Us",
    path: "/about",
    icon: Users,
    description: "Our story & team",
  },
  {
    name: "Contact",
    path: "/contact",
    icon: Phone,
    description: "Get in touch",
  },
];

interface MobileNavProps {
  className?: string;
}

export function MobileNav({ className }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const isActivePath = (path: string) => {
    return location.pathname === path;
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "h-12 w-12 rounded-full text-futuristic-text hover:text-futuristic-cyan hover:bg-futuristic-cyan/10 transition-all duration-300 active:scale-95",
            className,
          )}
          aria-label="Open navigation menu"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-[300px] sm:w-[350px] bg-futuristic-black/95 backdrop-blur-xl border-futuristic-cyan/20 p-0"
      >
        <VisuallyHidden>
          <SheetTitle>Navigation Menu</SheetTitle>
        </VisuallyHidden>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-futuristic-cyan/20">
          <Link
            to="/"
            className="flex items-center space-x-3 group"
            onClick={() => setIsOpen(false)}
          >
            <div className="relative">
              <TrendingUp className="h-8 w-8 text-futuristic-cyan group-hover:rotate-12 group-hover:scale-110 transition-all duration-300" />
              <div className="absolute inset-0 bg-futuristic-cyan/30 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <span className="text-xl font-bold text-futuristic-text group-hover:neon-text transition-all duration-300">
              MY CRYPTO
            </span>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="h-10 w-10 rounded-full text-futuristic-text-muted hover:text-futuristic-cyan hover:bg-futuristic-cyan/10 transition-all duration-300 active:scale-95"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <ScrollArea className="flex-1 px-6 py-4">
          {/* Navigation Links */}
          <div className="space-y-2">
            {navLinks.map((link) => {
              const isActive = isActivePath(link.path);
              const Icon = link.icon;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 group min-h-[60px] active:scale-95",
                    isActive
                      ? "bg-futuristic-cyan/15 text-futuristic-cyan border border-futuristic-cyan/30 shadow-lg shadow-futuristic-cyan/20"
                      : "text-futuristic-text-muted hover:text-futuristic-cyan hover:bg-futuristic-cyan/5 hover:border-futuristic-cyan/20 border border-transparent",
                  )}
                >
                  <div
                    className={cn(
                      "flex-shrink-0 p-2 rounded-lg transition-all duration-300",
                      isActive
                        ? "bg-futuristic-cyan/20 text-futuristic-cyan"
                        : "bg-futuristic-gray group-hover:bg-futuristic-cyan/10 group-hover:text-futuristic-cyan",
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-base">{link.name}</div>
                    {link.description && (
                      <div className="text-xs text-futuristic-text-muted mt-1">
                        {link.description}
                      </div>
                    )}
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              );
            })}
          </div>

          <Separator className="my-6 bg-futuristic-cyan/20" />

          {/* Authentication Buttons */}
          <div className="space-y-4">
            <Link to="/signin" onClick={() => setIsOpen(false)}>
              <Button
                variant="outline"
                className="w-full h-12 border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10 hover:border-futuristic-cyan hover:shadow-lg hover:shadow-futuristic-cyan/20 transition-all duration-300 active:scale-95"
              >
                <LogIn className="h-4 w-4 mr-2" />
                Sign In
              </Button>
            </Link>

            <Link to="/signup" onClick={() => setIsOpen(false)}>
              <Button className="w-full h-12 bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark font-medium futuristic-button transition-all duration-300 active:scale-95">
                <UserPlus className="h-4 w-4 mr-2" />
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-futuristic-cyan/5 to-futuristic-purple/5 border border-futuristic-cyan/20">
            <div className="text-sm font-medium text-futuristic-text mb-2">
              Market Status
            </div>
            <div className="flex items-center justify-between text-xs text-futuristic-text-muted">
              <span>BTC</span>
              <span className="text-green-400">$43,250</span>
            </div>
            <div className="flex items-center justify-between text-xs text-futuristic-text-muted mt-1">
              <span>ETH</span>
              <span className="text-red-400">$2,745</span>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
