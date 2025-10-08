import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, HelpCircle, Info, Mail, Users } from "lucide-react";

export default function More() {
  const menuItems = [
    {
      icon: Settings,
      title: "Settings",
      description: "Manage your preferences",
      action: () => alert("Settings coming soon!")
    },
    {
      icon: HelpCircle,
      title: "Help & Support",
      description: "Get help with your account",
      action: () => alert("Support coming soon!")
    },
    {
      icon: Info,
      title: "About COOX",
      description: "Learn more about our services",
      action: () => alert("About coming soon!")
    },
    {
      icon: Mail,
      title: "Contact Us",
      description: "Get in touch with our team",
      action: () => alert("Contact coming soon!")
    },
    {
      icon: Users,
      title: "Become a Professional",
      description: "Join our network of service providers",
      action: () => alert("Professional signup coming soon!")
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-8" data-testid="text-more-title">
          More Options
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Card 
                key={item.title} 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={item.action}
                data-testid={`card-more-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-3">
                    <Icon className="h-6 w-6 text-primary" />
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Version 1.0.0</p>
          <p className="text-sm text-muted-foreground">
            © 2024 COOX. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}