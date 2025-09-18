import { Link, useLocation } from "wouter";
import { Home, Calendar, User, MoreHorizontal } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function MobileBottomNav() {
  const [location] = useLocation();
  const { isAuthenticated } = useAuth();

  const navItems = [
    {
      name: "Home",
      href: "/",
      icon: Home,
      current: location === "/",
    },
    {
      name: "Bookings",
      href: "/booking",
      icon: Calendar,
      current: location === "/booking",
      requireAuth: true,
    },
    {
      name: "Profile",
      href: "/profile",
      icon: User,
      current: location === "/profile",
      requireAuth: true,
    },
    {
      name: "More",
      href: "/more",
      icon: MoreHorizontal,
      current: location === "/more",
    },
  ];

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      data-testid="mobile-bottom-nav"
    >
      <div className="flex items-center justify-around py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          
          // Skip auth-required items if not authenticated
          if (item.requireAuth && !isAuthenticated) {
            return null;
          }

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center py-2 px-3 min-w-0 flex-1 text-sm min-h-12 transition-colors ${
                item.current
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`}
              aria-label={`Navigate to ${item.name}`}
              data-testid={`mobile-nav-${item.name.toLowerCase()}`}
            >
              <Icon className={`h-5 w-5 mb-1 ${item.current ? "fill-current" : ""}`} />
              <span className="truncate">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}