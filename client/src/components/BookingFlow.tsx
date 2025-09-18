import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { insertBookingSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, Clock, Users, MapPin, ChefHat, Utensils } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const bookingFormSchema = insertBookingSchema.extend({
  eventDate: z.date({
    required_error: "Event date is required",
  }),
  eventTime: z.string().min(1, "Event time is required"),
  address: z.string().min(10, "Please provide a detailed address"),
  guestCount: z.number().min(1, "At least 1 guest is required").max(100),
  selectedDishes: z.array(z.string()).optional(),
  specialRequests: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

const BOOKING_STEPS = [
  { id: 1, title: "Select Service", description: "Choose your service type" },
  { id: 2, title: "Select Menu", description: "Pick your dishes" },
  { id: 3, title: "Event Details", description: "Date, time & location" },
  { id: 4, title: "Professional", description: "Choose your expert" },
  { id: 5, title: "Review", description: "Confirm details" },
  { id: 6, title: "Payment", description: "Complete booking" },
];

export default function BookingFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedOccasion, setSelectedOccasion] = useState<string>("");
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);
  const [selectedProfessional, setSelectedProfessional] = useState<string>("");
  
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      guestCount: 4,
      selectedDishes: [],
      specialRequests: "",
    },
  });

  // Data queries
  const { data: services } = useQuery({
    queryKey: ["/api/services"],
  });

  const { data: occasions } = useQuery({
    queryKey: ["/api/occasions"],
  });

  const { data: dishes } = useQuery({
    queryKey: ["/api/dishes"],
    enabled: currentStep >= 2,
  });

  const { data: professionals } = useQuery({
    queryKey: ["/api/professionals", selectedService],
    enabled: currentStep >= 4 && !!selectedService,
  });

  const { data: cuisines } = useQuery({
    queryKey: ["/api/cuisines"],
    enabled: currentStep >= 2,
  });

  // Create booking mutation
  const createBookingMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      const response = await apiRequest("POST", "/api/bookings", {
        ...data,
        serviceId: selectedService,
        professionalId: selectedProfessional,
        occasionId: selectedOccasion || undefined,
        selectedDishes: selectedDishes.length > 0 ? selectedDishes : undefined,
      });
      return response.json();
    },
    onSuccess: (booking) => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      toast({
        title: "Booking Created!",
        description: "Redirecting to payment...",
      });
      
      // Redirect to checkout with booking details
      const params = new URLSearchParams({
        booking: booking.id,
        amount: (booking.totalAmount || 1299).toString(),
        service: services?.find(s => s.id === selectedService)?.name || "Service",
        date: format(form.getValues("eventDate"), "PP"),
        time: form.getValues("eventTime"),
        guests: form.getValues("guestCount").toString(),
      });
      
      setLocation(`/checkout?${params}`);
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
        title: "Booking Failed",
        description: "Please try again or contact support",
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: BookingFormData) => {
    if (currentStep < 6) {
      // Move to next step
      setCurrentStep(prev => prev + 1);
      return;
    }

    // Final submission
    createBookingMutation.mutate(data);
  };

  const goToPrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const calculateTotal = () => {
    const basePrice = services?.find(s => s.id === selectedService)?.startingPrice || "299";
    const guestCount = form.watch("guestCount") || 4;
    const dishesPrice = selectedDishes.length * 50; // Rough estimate
    return parseInt(basePrice) + (guestCount * 100) + dishesPrice;
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4" data-testid="text-select-service">
                Select Service Type
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {services?.map((service) => (
                  <Card
                    key={service.id}
                    className={`cursor-pointer transition-colors ${
                      selectedService === service.id
                        ? "border-primary bg-primary/5"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedService(service.id)}
                    data-testid={`card-select-service-${service.id}`}
                  >
                    <CardContent className="p-4 text-center">
                      <ChefHat className="h-8 w-8 mx-auto mb-2 text-primary" />
                      <h4 className="font-semibold" data-testid={`text-service-name-${service.id}`}>
                        {service.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        From ₹{service.startingPrice}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4" data-testid="text-select-occasion">
                Select Occasion (Optional)
              </h3>
              <Select value={selectedOccasion} onValueChange={setSelectedOccasion}>
                <SelectTrigger data-testid="select-occasion">
                  <SelectValue placeholder="Choose an occasion" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="" data-testid="select-no-occasion">No specific occasion</SelectItem>
                  {occasions?.slice(0, 20).map((occasion) => (
                    <SelectItem
                      key={occasion.id}
                      value={occasion.id}
                      data-testid={`select-occasion-${occasion.id}`}
                    >
                      {occasion.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 2:
        const dishesByCuisine = dishes?.reduce((acc: any, dish: any) => {
          const cuisineName = cuisines?.find(c => c.id === dish.cuisineId)?.name || "Other";
          if (!acc[cuisineName]) acc[cuisineName] = [];
          acc[cuisineName].push(dish);
          return acc;
        }, {}) || {};

        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold" data-testid="text-select-menu">
                Select Menu Items
              </h3>
              <Badge variant="secondary" data-testid="badge-selected-count">
                {selectedDishes.length} selected
              </Badge>
            </div>

            <div className="max-h-96 overflow-y-auto space-y-6">
              {Object.entries(dishesByCuisine).map(([cuisineName, cuisineDishes]) => (
                <div key={cuisineName} data-testid={`section-cuisine-${cuisineName.replace(/\s+/g, '-').toLowerCase()}`}>
                  <h4 className="font-medium text-primary mb-3">{cuisineName}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(cuisineDishes as any[]).slice(0, 10).map((dish) => (
                      <div
                        key={dish.id}
                        className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedDishes.includes(dish.id)
                            ? "border-primary bg-primary/5"
                            : "hover:border-primary/50"
                        }`}
                        onClick={() => {
                          if (selectedDishes.includes(dish.id)) {
                            setSelectedDishes(prev => prev.filter(id => id !== dish.id));
                          } else {
                            setSelectedDishes(prev => [...prev, dish.id]);
                          }
                        }}
                        data-testid={`card-select-dish-${dish.id}`}
                      >
                        <Checkbox
                          checked={selectedDishes.includes(dish.id)}
                          readOnly
                          data-testid={`checkbox-dish-${dish.id}`}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-3 h-3 border-2 rounded-sm ${
                                dish.isVeg ? "border-green-600 bg-green-100" : "border-red-600 bg-red-100"
                              }`}
                            />
                            <span className="font-medium text-sm" data-testid={`text-dish-name-${dish.id}`}>
                              {dish.name}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold" data-testid="text-event-details">
              Event Details
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="eventDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel data-testid="label-event-date">Event Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                            data-testid="button-select-date"
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date()}
                          initialFocus
                          data-testid="calendar-event-date"
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="eventTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel data-testid="label-event-time">Event Time</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-event-time">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {[
                          "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM",
                          "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
                          "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"
                        ].map((time) => (
                          <SelectItem key={time} value={time} data-testid={`select-time-${time}`}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="guestCount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel data-testid="label-guest-count">Number of Guests</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1"
                        max="100"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                        data-testid="input-guest-count"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel data-testid="label-address">Complete Address</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter your complete address including apartment/house number, street, area, city, and pincode"
                      className="resize-none"
                      {...field}
                      data-testid="textarea-address"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="specialRequests"
              render={({ field }) => (
                <FormItem>
                  <FormLabel data-testid="label-special-requests">Special Requests (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Any special dietary requirements, cooking preferences, or additional requests"
                      className="resize-none"
                      {...field}
                      data-testid="textarea-special-requests"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold" data-testid="text-select-professional">
              Choose Your Professional
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {professionals?.map((professional) => (
                <Card
                  key={professional.id}
                  className={`cursor-pointer transition-colors ${
                    selectedProfessional === professional.id
                      ? "border-primary bg-primary/5"
                      : "hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedProfessional(professional.id)}
                  data-testid={`card-select-professional-${professional.id}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <img
                        src={professional.profileImageUrl || "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=100"}
                        alt={professional.name}
                        className="w-16 h-16 rounded-full object-cover"
                        data-testid={`img-professional-${professional.id}`}
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold" data-testid={`text-professional-name-${professional.id}`}>
                          {professional.name}
                        </h4>
                        {professional.speciality && (
                          <p className="text-sm text-muted-foreground" data-testid={`text-professional-speciality-${professional.id}`}>
                            {professional.speciality}
                          </p>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          {professional.experience && (
                            <span className="text-xs text-muted-foreground">
                              {professional.experience} years exp
                            </span>
                          )}
                          {professional.rating && (
                            <span className="text-xs text-amber-600">
                              ★ {professional.rating}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 5:
        const selectedServiceData = services?.find(s => s.id === selectedService);
        const selectedOccasionData = occasions?.find(o => o.id === selectedOccasion);
        const selectedProfessionalData = professionals?.find(p => p.id === selectedProfessional);
        const selectedDishesData = dishes?.filter(d => selectedDishes.includes(d.id));
        
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold" data-testid="text-review-booking">
              Review Your Booking
            </h3>
            
            <div className="space-y-4">
              <Card data-testid="card-booking-summary">
                <CardHeader>
                  <CardTitle className="text-lg">Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium">Service</p>
                      <p className="text-muted-foreground" data-testid="text-summary-service">
                        {selectedServiceData?.name}
                      </p>
                    </div>
                    
                    {selectedOccasionData && (
                      <div>
                        <p className="font-medium">Occasion</p>
                        <p className="text-muted-foreground" data-testid="text-summary-occasion">
                          {selectedOccasionData.name}
                        </p>
                      </div>
                    )}
                    
                    <div>
                      <p className="font-medium">Date & Time</p>
                      <p className="text-muted-foreground" data-testid="text-summary-datetime">
                        {form.watch("eventDate") && format(form.watch("eventDate"), "PPP")} at {form.watch("eventTime")}
                      </p>
                    </div>
                    
                    <div>
                      <p className="font-medium">Guests</p>
                      <p className="text-muted-foreground" data-testid="text-summary-guests">
                        {form.watch("guestCount")} people
                      </p>
                    </div>
                  </div>

                  {selectedProfessionalData && (
                    <div>
                      <p className="font-medium mb-2">Professional</p>
                      <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                        <img
                          src={selectedProfessionalData.profileImageUrl || "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=50"}
                          alt={selectedProfessionalData.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium text-sm" data-testid="text-summary-professional-name">
                            {selectedProfessionalData.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {selectedProfessionalData.speciality}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedDishesData && selectedDishesData.length > 0 && (
                    <div>
                      <p className="font-medium mb-2">Selected Dishes ({selectedDishesData.length})</p>
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        {selectedDishesData.map((dish) => (
                          <div key={dish.id} className="flex items-center space-x-2 text-sm">
                            <div
                              className={`w-3 h-3 border-2 rounded-sm ${
                                dish.isVeg ? "border-green-600 bg-green-100" : "border-red-600 bg-red-100"
                              }`}
                            />
                            <span data-testid={`text-selected-dish-${dish.id}`}>{dish.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center text-lg font-semibold">
                      <span>Total Amount</span>
                      <span className="text-primary" data-testid="text-total-amount">
                        ₹{calculateTotal()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6 text-center">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <Utensils className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2" data-testid="text-booking-confirmation">
                Booking Confirmed!
              </h3>
              <p className="text-muted-foreground" data-testid="text-booking-success">
                Redirecting to payment to complete your booking...
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isAuthenticated) {
    return (
      <Card data-testid="card-login-required">
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground mb-4" data-testid="text-login-required">
            Please log in to create a booking
          </p>
          <Button onClick={() => window.location.href = "/api/login"} data-testid="button-login">
            Log In
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8" data-testid="booking-flow">
      {/* Progress Steps */}
      <div className="flex items-center justify-between" data-testid="booking-steps">
        {BOOKING_STEPS.map((step, index) => (
          <div
            key={step.id}
            className={`flex items-center ${index !== BOOKING_STEPS.length - 1 ? "flex-1" : ""}`}
            data-testid={`step-${step.id}`}
          >
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {step.id}
              </div>
              <div className="text-center mt-2">
                <p className="text-xs font-medium">{step.title}</p>
                <p className="text-xs text-muted-foreground">{step.description}</p>
              </div>
            </div>
            {index !== BOOKING_STEPS.length - 1 && (
              <div
                className={`flex-1 h-px mx-4 ${
                  currentStep > step.id ? "bg-primary" : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <Card data-testid="card-step-content">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {renderStepContent()}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={goToPrevStep}
                  disabled={currentStep === 1}
                  data-testid="button-prev-step"
                >
                  Previous
                </Button>

                <Button
                  type="submit"
                  disabled={
                    (currentStep === 1 && !selectedService) ||
                    (currentStep === 4 && !selectedProfessional) ||
                    createBookingMutation.isPending
                  }
                  data-testid="button-next-step"
                >
                  {createBookingMutation.isPending
                    ? "Creating..."
                    : currentStep === 6
                    ? "Complete Booking"
                    : "Next"}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
