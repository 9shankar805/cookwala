import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChefHat, Users, Clock, Star, CheckCircle } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Professional Chef",
      description: "Experienced chefs for special occasions and events",
      price: "₹2,500/day",
      features: ["5+ years experience", "Multi-cuisine expertise", "Event planning", "Premium ingredients"],
      icon: <ChefHat className="h-8 w-8 text-orange-600" />
    },
    {
      id: 2,
      title: "Home Cook",
      description: "Daily meal preparation and home-style cooking",
      price: "₹1,200/day",
      features: ["Home-style cooking", "Daily meal prep", "Healthy options", "Local cuisine"],
      icon: <Users className="h-8 w-8 text-orange-600" />
    },
    {
      id: 3,
      title: "Party Catering",
      description: "Complete catering solutions for parties and gatherings",
      price: "₹500/person",
      features: ["Bulk cooking", "Party setup", "Serving staff", "Cleanup service"],
      icon: <Star className="h-8 w-8 text-orange-600" />
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Services
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional cooking services tailored to your needs. From daily meals to special events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service) => (
            <Card key={service.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  {service.icon}
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <p className="text-muted-foreground">{service.description}</p>
                <div className="text-2xl font-bold text-orange-600 mt-2">
                  {service.price}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  Book Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-orange-50 rounded-lg p-8 text-center">
          <Clock className="h-12 w-12 text-orange-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2">1</div>
              <h3 className="font-semibold mb-2">Choose Service</h3>
              <p className="text-sm text-muted-foreground">Select the cooking service that fits your needs</p>
            </div>
            <div>
              <div className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2">2</div>
              <h3 className="font-semibold mb-2">Book & Schedule</h3>
              <p className="text-sm text-muted-foreground">Pick your date, time, and menu preferences</p>
            </div>
            <div>
              <div className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2">3</div>
              <h3 className="font-semibold mb-2">Enjoy Fresh Food</h3>
              <p className="text-sm text-muted-foreground">Our chef arrives and prepares delicious meals</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}