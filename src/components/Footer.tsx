import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TrendingUp, Twitter, Send, Linkedin, Facebook } from "lucide-react";
import { useIsMobile, useIsTablet } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const Footer = () => {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Market", path: "/market" },
    { name: "Trade", path: "/trade" },
    { name: "Learn", path: "/learn" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Send, label: "Telegram", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Facebook, label: "Facebook", href: "#" },
  ];

  return (
    <footer className="bg-futuristic-black border-t border-futuristic-cyan/20 shadow-2xl shadow-futuristic-cyan/5">
      <div
        className={cn(
          "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
          isMobile ? "py-8" : "py-12",
        )}
      >
        <div
          className={cn(
            "grid gap-8",
            isMobile ? "grid-cols-1" : isTablet ? "grid-cols-2" : "grid-cols-3",
          )}
        >
          {/* Company Description */}
          <div className={cn("space-y-4", isTablet && "col-span-2")}>
            <div className="flex items-center space-x-2">
              <TrendingUp
                className={cn(
                  "text-futuristic-cyan",
                  isMobile ? "h-5 w-5" : "h-6 w-6",
                )}
              />
              <span
                className={cn(
                  "font-bold text-futuristic-text",
                  isMobile ? "text-base" : "text-lg",
                )}
              >
                MY CRYPTO
              </span>
            </div>
            <p className="text-futuristic-text-muted text-sm leading-relaxed max-w-md">
              Your trusted gateway to the digital currency revolution. We
              provide secure, fast, and reliable cryptocurrency trading services
              with institutional-grade security and 24/7 global access.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3
              className={cn(
                "font-semibold text-futuristic-text",
                isMobile ? "text-base" : "text-lg",
              )}
            >
              Quick Links
            </h3>
            <div
              className={cn(
                "grid gap-3",
                isMobile ? "grid-cols-2" : "grid-cols-1",
              )}
            >
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-futuristic-text-muted hover:text-futuristic-cyan transition-all duration-300 text-sm hover:shadow-sm hover:shadow-futuristic-cyan/20",
                    "min-h-[44px] flex items-center py-2 active:scale-95",
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className={cn("space-y-4", isTablet && "col-span-2")}>
            <h3
              className={cn(
                "font-semibold text-futuristic-text",
                isMobile ? "text-base" : "text-lg",
              )}
            >
              Stay Updated
            </h3>
            <p className="text-futuristic-text-muted text-sm max-w-sm">
              Subscribe to our newsletter for the latest crypto news and
              updates.
            </p>
            <div
              className={cn(
                "space-y-3",
                !isMobile && "flex space-y-0 space-x-2",
              )}
            >
              <Input
                type="email"
                placeholder="Enter your email"
                className={cn(
                  "bg-futuristic-gray border-border text-futuristic-text placeholder:text-futuristic-text-muted focus:border-futuristic-cyan focus:shadow-md focus:shadow-futuristic-cyan/20 transition-all duration-300",
                  isMobile ? "h-12 text-base" : "h-10",
                )}
              />
              <Button
                size={isMobile ? "default" : "sm"}
                className={cn(
                  "bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark font-medium whitespace-nowrap futuristic-button transition-all duration-300 active:scale-95",
                  isMobile ? "w-full h-12" : "h-10",
                )}
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          className={cn(
            "pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0",
            isMobile ? "mt-8" : "mt-12",
          )}
        >
          {/* Social Media */}
          <div className="flex items-center justify-center space-x-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className={cn(
                  "text-futuristic-text-muted hover:text-futuristic-cyan transition-all duration-300 hover:scale-110 hover:shadow-md hover:shadow-futuristic-cyan/20 active:scale-95",
                  "p-2 rounded-full min-h-[44px] min-w-[44px] flex items-center justify-center",
                )}
                aria-label={social.label}
              >
                <social.icon className={cn(isMobile ? "h-6 w-6" : "h-5 w-5")} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div
            className={cn(
              "text-futuristic-text-muted text-center",
              isMobile ? "text-xs" : "text-sm",
            )}
          >
            © 2025 MY CRYPTO. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
