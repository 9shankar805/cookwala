import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [location] = useLocation();
  const { isAuthenticated, user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/", current: location === "/" },
    { name: "Menu", href: "/menu", current: location === "/menu" },
    { name: "Occasions", href: "/occasions", current: location === "/occasions" },
    { name: "Cuisines", href: "/cuisines", current: location === "/cuisines" },
    { name: "Professionals", href: "/professionals", current: location === "/professionals" },
    ...(isAuthenticated ? [{ name: "Bookings", href: "/booking", current: location === "/booking" }] : []),
  ];

  return (
    <header className="bg-card shadow-sm sticky top-0 z-50" data-testid="header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center" data-testid="link-home-logo">
            <img
              src="https://www.coox.in/cdn-cgi/image/width=48/https://coox-beta.s3.ap-south-1.amazonaws.com/images/website/default/coox_logo.jpg"
              alt="COOX Logo"
              className="h-8 w-auto"
              data-testid="img-logo"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav hidden md:flex space-x-8" data-testid="nav-desktop">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors ${
                  item.current
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
                data-testid={`link-nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4" data-testid="auth-buttons-desktop">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground" data-testid="text-user-greeting">
                  Welcome, {user?.firstName || user?.email?.split("@")[0] || "User"}!
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => (window.location.href = "/api/logout")}
                  data-testid="button-logout"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={() => (window.location.href = "/api/login")}
                data-testid="button-login"
              >
                Login
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" data-testid="icon-close-menu" />
            ) : (
              <Menu className="h-6 w-6" data-testid="icon-open-menu" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t" data-testid="nav-mobile">
            <nav className="space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2 rounded font-medium transition-colors ${
                    item.current
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-primary hover:bg-muted"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`link-mobile-nav-${item.name.toLowerCase()}`}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile Auth */}
              <div className="pt-4 border-t" data-testid="auth-buttons-mobile">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <div className="px-3 py-2 text-sm text-muted-foreground" data-testid="text-mobile-user-greeting">
                      Welcome, {user?.firstName || user?.email?.split("@")[0] || "User"}!
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mx-3"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        window.location.href = "/api/logout";
                      }}
                      data-testid="button-mobile-logout"
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Button
                    size="sm"
                    className="mx-3"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      window.location.href = "/api/login";
                    }}
                    data-testid="button-mobile-login"
                  >
                    Login
                  </Button>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
