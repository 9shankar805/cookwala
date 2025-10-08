import Header from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Users, Award, Clock } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Happy Customers", value: "10,000+", icon: <Users className="h-6 w-6" /> },
    { label: "Professional Chefs", value: "500+", icon: <Award className="h-6 w-6" /> },
    { label: "Cities Served", value: "25+", icon: <Heart className="h-6 w-6" /> },
    { label: "Years of Service", value: "5+", icon: <Clock className="h-6 w-6" /> }
  ];

  const team = [
    {
      name: "Rajesh Kumar",
      role: "Head Chef",
      experience: "15+ years",
      specialty: "North Indian Cuisine"
    },
    {
      name: "Priya Sharma", 
      role: "Senior Chef",
      experience: "12+ years",
      specialty: "South Indian Cuisine"
    },
    {
      name: "Amit Singh",
      role: "Event Specialist",
      experience: "10+ years", 
      specialty: "Party Catering"
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            About Cookwala
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We're passionate about bringing authentic, delicious home-cooked meals to your doorstep. 
            Our mission is to connect skilled chefs with food lovers across India.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6">
              <CardContent className="p-0">
                <div className="text-orange-600 mb-2 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2019, Cookwala started with a simple idea: everyone deserves access to 
                fresh, authentic, home-cooked meals. We began as a small team of food enthusiasts 
                who believed that great food brings people together.
              </p>
              <p>
                Today, we've grown into India's leading on-demand cooking platform, connecting 
                thousands of skilled chefs with families across 25+ cities. Our chefs are carefully 
                vetted professionals who share our passion for quality and authenticity.
              </p>
              <p>
                Whether you need a daily cook, a special occasion chef, or catering for events, 
                we're here to make your culinary dreams come true.
              </p>
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold mb-6">Our Values</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Heart className="h-5 w-5 text-orange-600 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Quality First</h3>
                  <p className="text-sm text-muted-foreground">
                    We use only the freshest ingredients and maintain the highest hygiene standards.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="h-5 w-5 text-orange-600 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Customer Focused</h3>
                  <p className="text-sm text-muted-foreground">
                    Your satisfaction is our priority. We listen, adapt, and continuously improve.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="h-5 w-5 text-orange-600 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Authentic Flavors</h3>
                  <p className="text-sm text-muted-foreground">
                    Traditional recipes passed down through generations, prepared with love.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-center mb-8">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-10 w-10 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{member.name}</h3>
                  <Badge variant="secondary" className="mb-2">{member.role}</Badge>
                  <p className="text-sm text-muted-foreground mb-1">{member.experience}</p>
                  <p className="text-sm font-medium text-orange-600">{member.specialty}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}