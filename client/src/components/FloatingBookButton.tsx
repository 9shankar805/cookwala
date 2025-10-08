import { useState, useEffect } from "react";
import { ChefHat, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import IndianCalendar from "@/components/IndianCalendar";

export default function FloatingBookButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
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
      <div className="fixed right-4 bottom-28 z-30 md:hidden">
        <Button
          onClick={handleBookNow}
          size="lg"
          className={`rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-3 transition-all duration-300 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-80"
          }`}
          data-testid="floating-book-button"
        >
          <ChefHat className="h-4 w-4 mr-2" />
          <span className="text-sm font-medium">Book</span>
        </Button>
      </div>

      {/* Calendar Button - always visible on mobile */}
      <div className="fixed left-4 bottom-28 z-30 md:hidden">
        <Button
          onClick={() => setIsCalendarOpen(true)}
          variant="outline"
          size="lg"
          className="rounded-full shadow-lg bg-card hover:bg-muted text-foreground px-3 py-3"
          data-testid="floating-calendar-button"
          aria-label="View Calendar"
        >
          <Calendar className="h-4 w-4" />
        </Button>
      </div>

      {/* Indian Calendar Modal */}
      <IndianCalendar 
        isOpen={isCalendarOpen} 
        onClose={() => setIsCalendarOpen(false)} 
      />
    </>
  );
}