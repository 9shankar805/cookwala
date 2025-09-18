import { useState, useEffect } from "react";
import { ChefHat, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export default function FloatingBookButton() {
  const [isVisible, setIsVisible] = useState(false);
  const { isAuthenticated } = useAuth();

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
      window.location.href = "/booking";
    } else {
      window.location.href = "/api/login";
    }
  };

  return (
    <>
      {/* Floating Book Button - visible on mobile only */}
      <div className="fixed bottom-20 right-4 z-40 md:hidden">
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
      <div className="fixed bottom-20 left-4 z-40 md:hidden">
        <Button
          onClick={() => window.location.href = "/menu"}
          variant="outline"
          size="lg"
          className="rounded-full shadow-lg bg-card hover:bg-muted text-foreground px-4 py-4"
          data-testid="floating-menu-button"
        >
          <Calendar className="h-5 w-5" />
        </Button>
      </div>
    </>
  );
}