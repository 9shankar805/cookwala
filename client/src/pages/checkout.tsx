import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = import.meta.env.VITE_STRIPE_PUBLIC_KEY 
  ? loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY)
  : null;

const CheckoutForm = ({ bookingDetails }: { bookingDetails: any }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/booking`,
        },
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Payment Successful",
          description: "Your booking has been confirmed!",
        });
        setLocation("/booking");
      }
    } catch (error) {
      toast({
        title: "Payment Error",
        description: "An unexpected error occurred during payment",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Booking Summary */}
      <Card data-testid="card-booking-summary">
        <CardHeader>
          <CardTitle data-testid="text-summary-title">Booking Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p data-testid="text-summary-service">
              <strong>Service:</strong> {bookingDetails?.service || "Cook & Chef"}
            </p>
            <p data-testid="text-summary-date">
              <strong>Date:</strong> {bookingDetails?.date || new Date().toLocaleDateString()}
            </p>
            <p data-testid="text-summary-time">
              <strong>Time:</strong> {bookingDetails?.time || "6:00 PM"}
            </p>
            <p data-testid="text-summary-guests">
              <strong>Guests:</strong> {bookingDetails?.guests || 4}
            </p>
            <p data-testid="text-summary-amount">
              <strong>Total Amount:</strong> ₹{bookingDetails?.amount || 1299}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Payment Form */}
      <Card data-testid="card-payment-form">
        <CardHeader>
          <CardTitle data-testid="text-payment-title">Payment Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-payment">
            <PaymentElement data-testid="payment-element" />
            <Button
              type="submit"
              disabled={!stripe || isProcessing}
              className="w-full"
              data-testid="button-pay"
            >
              {isProcessing ? "Processing..." : `Pay ₹${bookingDetails?.amount || 1299}`}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default function Checkout() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [clientSecret, setClientSecret] = useState("");
  const [bookingDetails, setBookingDetails] = useState<any>(null);
  const [, setLocation] = useLocation();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You need to log in to make payments. Redirecting...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  useEffect(() => {
    if (!isAuthenticated) return;

    // Get booking details from URL params or local storage
    const urlParams = new URLSearchParams(window.location.search);
    const bookingId = urlParams.get('booking');
    const amount = urlParams.get('amount');

    if (!amount) {
      toast({
        title: "Invalid Checkout",
        description: "Missing booking information. Redirecting to bookings...",
        variant: "destructive",
      });
      setLocation("/booking");
      return;
    }

    // Set booking details
    setBookingDetails({
      bookingId,
      amount: parseFloat(amount),
      service: urlParams.get('service') || "Cook & Chef",
      date: urlParams.get('date') || new Date().toLocaleDateString(),
      time: urlParams.get('time') || "6:00 PM",
      guests: urlParams.get('guests') || 4,
    });

    // Create PaymentIntent
    apiRequest("POST", "/api/create-payment-intent", {
      amount: parseFloat(amount),
      bookingId,
    })
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
      })
      .catch((error) => {
        console.error("Error creating payment intent:", error);
        toast({
          title: "Payment Error",
          description: "Failed to initialize payment. Please try again.",
          variant: "destructive",
        });
        setLocation("/booking");
      });
  }, [isAuthenticated, toast, setLocation]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  // Show message if Stripe is not configured
  if (!stripePromise) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-foreground mb-4">Payment Not Available</h1>
            <p className="text-muted-foreground mb-8">
              Payment processing is currently not configured. Please contact support to complete your booking.
            </p>
            <Button onClick={() => setLocation("/booking")} data-testid="button-back-bookings">
              Back to Bookings
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center py-12" data-testid="loading-checkout">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  // Make SURE to wrap the form in <Elements> which provides the stripe context.
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-checkout-title">
            Checkout
          </h1>
          <p className="text-muted-foreground" data-testid="text-checkout-subtitle">
            Complete your booking payment
          </p>
        </div>

        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm bookingDetails={bookingDetails} />
        </Elements>
      </div>
    </div>
  );
}
