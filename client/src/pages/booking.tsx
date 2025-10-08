import { useState } from "react";
import Header from "@/components/Header";
import MobileBottomNav from "@/components/MobileBottomNav";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, Users, MapPin, ChefHat, Star, CheckCircle, Phone, Mail } from "lucide-react";

export default function Booking() {
  const { isAuthenticated } = useAuth();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [occasion, setOccasion] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Show login prompt if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Login Required</h1>
          <p className="text-muted-foreground mb-8">
            Please log in to book our services
          </p>
          <Button onClick={() => window.location.href = "/login"} size="lg">
            Login to Continue
          </Button>
        </div>
      </div>
    );
  }

  const services = [
    { 
      id: '1', 
      name: 'Home Cook', 
      price: 1500, 
      description: 'Simple home-style cooking for daily meals',
      features: ['Basic cooking', 'Home-style meals', 'Kitchen cleanup'],
      rating: 4.5
    },
    { 
      id: '2', 
      name: 'Professional Chef', 
      price: 2500, 
      description: 'Experienced chef for special occasions',
      features: ['Multi-cuisine expertise', 'Professional presentation', 'Menu planning'],
      rating: 4.8
    },
    { 
      id: '3', 
      name: 'Party Catering', 
      price: 5000, 
      description: 'Full party catering with multiple dishes',
      features: ['Multiple dishes', 'Buffet setup', 'Serving assistance'],
      rating: 4.7
    },
    { 
      id: '4', 
      name: 'Event Chef', 
      price: 8000, 
      description: 'Premium chef service for large events',
      features: ['Premium ingredients', 'Live cooking', 'Full event management'],
      rating: 4.9
    }
  ];

  const occasions = [
    "Birthday Party", "Anniversary", "House Party", "Corporate Event", 
    "Wedding", "Baby Shower", "Kitty Party", "Festival Celebration",
    "Dinner Party", "Lunch Gathering", "Other"
  ];

  const cuisines = [
    "North Indian", "South Indian", "Chinese", "Continental", "Italian",
    "Mexican", "Thai", "Japanese", "Punjabi", "Bengali", "Gujarati", "Maharashtrian"
  ];

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM",
    "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setStep(4); // Success step
      setIsSubmitting(false);
    }, 2000);
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const selectedServiceData = services.find(s => s.id === selectedService);
  const totalPrice = selectedServiceData ? selectedServiceData.price * (parseInt(guestCount) || 1) : 0;

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Select Service Type</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <Card 
                    key={service.id} 
                    className={`cursor-pointer transition-all ${selectedService === service.id ? 'ring-2 ring-primary' : 'hover:shadow-md'}`}
                    onClick={() => setSelectedService(service.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold">{service.name}</h4>
                        <Badge variant="secondary">₹{service.price}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{service.rating}</span>
                      </div>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-1">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="occasion">Occasion Type</Label>
                <Select value={occasion} onValueChange={setOccasion}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select occasion" />
                  </SelectTrigger>
                  <SelectContent>
                    {occasions.map((occ) => (
                      <SelectItem key={occ} value={occ}>{occ}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="guests">Number of Guests</Label>
                <Input
                  id="guests"
                  type="number"
                  min="1"
                  max="100"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  placeholder="Enter number of guests"
                />
              </div>
            </div>

            <div>
              <Label>Preferred Cuisines (Select multiple)</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {cuisines.map((cuisine) => (
                  <Badge
                    key={cuisine}
                    variant={selectedCuisines.includes(cuisine) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedCuisines(prev => 
                        prev.includes(cuisine) 
                          ? prev.filter(c => c !== cuisine)
                          : [...prev, cuisine]
                      );
                    }}
                  >
                    {cuisine}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="date">Preferred Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <Label htmlFor="time">Preferred Time</Label>
                <Select value={selectedTime} onValueChange={setSelectedTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="address">Complete Address</Label>
              <Textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your complete address with landmark"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="requests">Special Requests (Optional)</Label>
              <Textarea
                id="requests"
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Dietary restrictions, specific dishes, or special instructions"
                rows={3}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Booking Summary</h3>
            
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between">
                  <span className="font-medium">Service:</span>
                  <span>{selectedServiceData?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Occasion:</span>
                  <span>{occasion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Date & Time:</span>
                  <span>{selectedDate} at {selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Guests:</span>
                  <span>{guestCount} people</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Cuisines:</span>
                  <span>{selectedCuisines.join(", ")}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Estimated Total:</span>
                  <span>₹{totalPrice.toLocaleString()}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  *Final price may vary based on menu selection and ingredients
                </p>
              </CardContent>
            </Card>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">What happens next?</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• We'll call you within 30 minutes to confirm details</li>
                <li>• Our chef will share the final menu and ingredients list</li>
                <li>• You can choose to provide ingredients or we'll arrange them</li>
                <li>• Chef arrives 30 minutes before cooking time</li>
              </ul>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-green-600">Booking Confirmed!</h3>
            <p className="text-muted-foreground">
              Your booking has been submitted successfully. We'll contact you shortly to confirm all details.
            </p>
            
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Booking Reference: #CW{Date.now().toString().slice(-6)}</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Service:</span>
                    <span>{selectedServiceData?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span>{selectedDate} at {selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Guests:</span>
                    <span>{guestCount} people</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4 justify-center">
              <Button onClick={() => window.location.href = "/"}>
                Back to Home
              </Button>
              <Button variant="outline" onClick={() => window.location.href = "/profile"}>
                View Profile
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (step === 4) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <Card className="shadow-lg">
            <CardContent className="p-8">
              {renderStepContent()}
            </CardContent>
          </Card>
        </div>
        <MobileBottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-0">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <ChefHat className="h-12 w-12 mx-auto mb-4 text-orange-600" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Book Your Chef
          </h1>
          <p className="text-gray-600">
            Get a professional chef at your doorstep in 3 easy steps
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3].map((stepNum) => (
            <div key={stepNum} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= stepNum ? 'bg-primary text-primary-foreground' : 'bg-gray-200 text-gray-600'
              }`}>
                {stepNum}
              </div>
              {stepNum < 3 && (
                <div className={`w-16 h-1 mx-2 ${
                  step > stepNum ? 'bg-primary' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        <Card className="shadow-lg">
          <CardHeader className="bg-orange-50">
            <CardTitle className="flex items-center gap-2 text-orange-800">
              <Calendar className="h-5 w-5" />
              Step {step}: {step === 1 ? 'Service Selection' : step === 2 ? 'Event Details' : 'Confirmation'}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit}>
              {renderStepContent()}
              
              <div className="flex justify-between mt-8 pt-6 border-t">
                {step > 1 && (
                  <Button type="button" variant="outline" onClick={prevStep}>
                    Previous
                  </Button>
                )}
                
                <div className="ml-auto">
                  {step < 3 ? (
                    <Button 
                      type="button" 
                      onClick={nextStep}
                      disabled={
                        (step === 1 && (!selectedService || !guestCount)) ||
                        (step === 2 && (!selectedDate || !selectedTime || !address || !phone))
                      }
                    >
                      Next Step
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-orange-600 hover:bg-orange-700"
                    >
                      {isSubmitting ? (
                        <>
                          <Clock className="h-4 w-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Confirm Booking"
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Price Estimate */}
        {selectedService && guestCount && (
          <Card className="mt-6 bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <span className="font-medium text-green-800">Estimated Price:</span>
                <span className="text-xl font-bold text-green-600">₹{totalPrice.toLocaleString()}</span>
              </div>
              <p className="text-sm text-green-700 mt-1">
                Based on {selectedServiceData?.name} for {guestCount} guests
              </p>
            </CardContent>
          </Card>
        )}
      </div>
      <MobileBottomNav />
    </div>
  );
}