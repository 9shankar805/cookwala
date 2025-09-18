import { useState, useEffect } from "react";
import { ChefHat, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";

export default function FloatingBookButton() {
  const [isVisible, setIsVisible] = useState(false);
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button after scrolling down 100px
      if (window.pageYOffset > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const handleBookNow = () => {
    if (isAuthenticated) {
      navigate("/booking");
    } else {
      window.location.href = "/api/login";
    }
  };

  return (
    <>
      {/* Floating Book Button - visible on mobile only */}
      <div 
        className="fixed right-4 z-40 md:hidden"
        style={{ bottom: `calc(80px + env(safe-area-inset-bottom))` }}
      >
        <Button
          onClick={handleBookNow}
          size="lg"
          className={`rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-4 transition-all duration-300 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-80"
          }`}
          data-testid="floating-book-button"
        >
          <ChefHat className="h-5 w-5 mr-2" />
          Book Now
        </Button>
      </div>

      {/* Quick Action Button - always visible on mobile */}
      <div 
        className="fixed left-4 z-40 md:hidden"
        style={{ bottom: `calc(80px + env(safe-area-inset-bottom))` }}
      >
        <Button
          onClick={() => navigate("/menu")}
          variant="outline"
          size="lg"
          className="rounded-full shadow-lg bg-card hover:bg-muted text-foreground px-4 py-4"
          data-testid="floating-menu-button"
          aria-label="View Menu"
        >
          <Calendar className="h-5 w-5" />
        </Button>
      </div>
    </>
  );
}