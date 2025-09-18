import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import MobileBottomNav from "@/components/MobileBottomNav";
import FloatingBookButton from "@/components/FloatingBookButton";
import Landing from "@/pages/landing";
import LoginPage from "@/pages/login";
import Home from "@/pages/home";
import Menu from "@/pages/menu";
import Occasions from "@/pages/occasions";
import Cuisines from "@/pages/cuisines";
import Professionals from "@/pages/professionals";
import Booking from "@/pages/booking";
import Checkout from "@/pages/checkout";
import More from "@/pages/more";
import Profile from "@/pages/profile";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {/* Login page accessible to everyone */}
      <Route path="/login" component={LoginPage} />
      
      {isLoading || !isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/menu" component={Menu} />
          <Route path="/occasions" component={Occasions} />
          <Route path="/cuisines" component={Cuisines} />
          <Route path="/professionals" component={Professionals} />
          <Route path="/more" component={More} />
        </>
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/menu" component={Menu} />
          <Route path="/occasions" component={Occasions} />
          <Route path="/cuisines" component={Cuisines} />
          <Route path="/professionals" component={Professionals} />
          <Route path="/booking" component={Booking} />
          <Route path="/checkout" component={Checkout} />
          <Route path="/profile" component={Profile} />
          <Route path="/more" component={More} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <MobileBottomNav />
        <FloatingBookButton />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
