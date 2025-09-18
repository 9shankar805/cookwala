import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ServiceCardProps {
  service: {
    id: string;
    name: string;
    description?: string;
    startingPrice: string;
    rating?: string;
    imageUrl?: string;
  };
  "data-testid"?: string;
}

export default function ServiceCard({ service, "data-testid": testId }: ServiceCardProps) {
  const handleBookNow = () => {
    // Redirect to login or booking page
    window.location.href = "/api/login";
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 fill-current text-amber-500" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative">
          <Star className="h-4 w-4 text-gray-300" />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star className="h-4 w-4 fill-current text-amber-500" />
          </div>
        </div>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300" data-testid={testId}>
      <img
        src={service.imageUrl || `https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400`}
        alt={service.name}
        className="w-full h-48 object-cover"
        data-testid={`img-service-${service.id}`}
      />
      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2" data-testid={`text-service-name-${service.id}`}>
          {service.name}
        </h3>
        <p className="text-primary font-semibold mb-2" data-testid={`text-service-price-${service.id}`}>
          Starts ₹ {service.startingPrice}
        </p>
        {service.rating && (
          <div className="flex items-center mb-4" data-testid={`rating-service-${service.id}`}>
            <div className="flex mr-2">
              {renderStars(parseFloat(service.rating))}
            </div>
            <span className="text-muted-foreground text-sm">
              {service.rating}
            </span>
          </div>
        )}
        {service.description && (
          <p className="text-muted-foreground text-sm mb-4" data-testid={`text-service-description-${service.id}`}>
            {service.description}
          </p>
        )}
        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          onClick={handleBookNow}
          data-testid={`button-book-service-${service.id}`}
        >
          Book Now
        </Button>
      </CardContent>
    </Card>
  );
}
