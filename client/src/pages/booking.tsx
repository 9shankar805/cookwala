import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/Header";
import BookingFlow from "@/components/BookingFlow";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Booking() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You need to log in to access bookings. Redirecting...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  const { data: bookings, isLoading } = useQuery({
    queryKey: ["/api/bookings"],
    retry: false,
    enabled: isAuthenticated,
  });

  const updateBookingMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await fetch(`/api/bookings/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
        credentials: "include",
      });

      if (!response.ok) {
        const error = new Error(await response.text() || "Failed to update booking");
        throw error;
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      toast({
        title: "Success",
        description: "Booking updated successfully",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update booking",
        variant: "destructive",
      });
    },
  });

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

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-booking-title">
            Your Bookings
          </h1>
          <p className="text-muted-foreground text-lg" data-testid="text-booking-subtitle">
            Manage your service bookings and create new ones
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Booking Form */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="text-new-booking-title">
              Create New Booking
            </h2>
            <BookingFlow />
          </div>

          {/* Existing Bookings */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="text-existing-bookings-title">
              Your Bookings
            </h2>

            {/* Loading State */}
            {isLoading && (
              <div className="flex justify-center items-center py-8" data-testid="loading-bookings">
                <div className="animate-spin w-6 h-6 border-4 border-primary border-t-transparent rounded-full" />
              </div>
            )}

            {/* Bookings List */}
            {!isLoading && bookings && bookings.length > 0 && (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <Card key={booking.id} data-testid={`card-booking-${booking.id}`}>
                    <CardHeader>
                      <CardTitle className="flex justify-between items-center">
                        <span data-testid={`text-booking-id-${booking.id}`}>
                          Booking #{booking.id.slice(-8)}
                        </span>
                        <span
                          className={`px-2 py-1 rounded text-sm ${
                            booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                          }`}
                          data-testid={`status-booking-${booking.id}`}
                        >
                          {booking.status}
                        </span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <p data-testid={`text-booking-date-${booking.id}`}>
                          <strong>Date:</strong> {new Date(booking.eventDate).toLocaleDateString()}
                        </p>
                        {booking.eventTime && (
                          <p data-testid={`text-booking-time-${booking.id}`}>
                            <strong>Time:</strong> {booking.eventTime}
                          </p>
                        )}
                        {booking.guestCount && (
                          <p data-testid={`text-booking-guests-${booking.id}`}>
                            <strong>Guests:</strong> {booking.guestCount}
                          </p>
                        )}
                        {booking.totalAmount && (
                          <p data-testid={`text-booking-amount-${booking.id}`}>
                            <strong>Amount:</strong> ₹{booking.totalAmount}
                          </p>
                        )}
                        <p data-testid={`text-booking-address-${booking.id}`}>
                          <strong>Address:</strong> {booking.address}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 mt-4">
                        {booking.status === 'pending' && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => updateBookingMutation.mutate({ id: booking.id, status: 'confirmed' })}
                              disabled={updateBookingMutation.isPending}
                              data-testid={`button-confirm-${booking.id}`}
                            >
                              Confirm
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateBookingMutation.mutate({ id: booking.id, status: 'cancelled' })}
                              disabled={updateBookingMutation.isPending}
                              data-testid={`button-cancel-${booking.id}`}
                            >
                              Cancel
                            </Button>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* No Bookings */}
            {!isLoading && (!bookings || bookings.length === 0) && (
              <Card data-testid="no-bookings-card">
                <CardContent className="text-center py-8">
                  <p className="text-muted-foreground" data-testid="text-no-bookings">
                    You don't have any bookings yet. Create your first booking using the form on the left.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
