import { useAuth } from "@/hooks/useAuth";
import { useState, useEffect } from "react";
import Landing from "./landing";

export default function Home() {
  const { user } = useAuth();
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {showWelcome && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-welcome">
              Welcome back, {user?.firstName || user?.email || "User"}!
            </h1>
            <p className="text-muted-foreground" data-testid="text-welcome-subtitle">
              Ready to book your next culinary experience?
            </p>
          </div>
        </div>
      )}
      
      {/* Show the same landing page content for logged in users */}
      <Landing />
    </div>
  );
}
