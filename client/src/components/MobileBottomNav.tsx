import { Link, useLocation } from "wouter";
import { Home, ChefHat, Calendar, User, Menu } from "lucide-react";

export default function MobileBottomNav() {
  const [location] = useLocation();

  const navItems = [
    {
      name: "Home",
      href: "/",
      icon: Home,
      current: location === "/",
    },
    {
      name: "Menu",
      href: "/menu",
      icon: ChefHat,
      current: location === "/menu",
    },
    {
      name: "Booking",
      href: "/booking",
      icon: Calendar,
      current: location === "/booking",
    },
    {
      name: "Profile",
      href: "/profile",
      icon: User,
      current: location === "/profile",
    },
    {
      name: "More",
      href: "/more",
      icon: Menu,
      current: location === "/more",
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:hidden shadow-lg">
      <div className="flex items-center justify-around py-3 pb-safe">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-2 min-w-0 flex-1 text-xs transition-all duration-200 ${
                item.current
                  ? "text-orange-600 scale-105"
                  : "text-gray-500 hover:text-orange-600"
              }`}
            >
              <div className={`p-1.5 rounded-full transition-all duration-200 ${
                item.current ? "bg-orange-100" : "hover:bg-gray-100"
              }`}>
                <Icon className="h-4 w-4" />
              </div>
              <span className="mt-1 font-medium text-xs">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}