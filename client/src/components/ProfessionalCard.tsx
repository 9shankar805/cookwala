import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ProfessionalCardProps {
  professional: {
    id: string;
    name: string;
    speciality?: string;
    experience?: number;
    rating?: string;
    profileImageUrl?: string;
    description?: string;
  };
  "data-testid"?: string;
}

export default function ProfessionalCard({ 
  professional, 
  "data-testid": testId 
}: ProfessionalCardProps) {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-3 w-3 fill-current text-amber-500" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative">
          <Star className="h-3 w-3 text-gray-300" />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star className="h-3 w-3 fill-current text-amber-500" />
          </div>
        </div>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-3 w-3 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300" data-testid={testId}>
      <img
        src={professional.profileImageUrl || "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=400"}
        alt={`${professional.name} - Professional`}
        className="w-full h-32 object-cover"
        data-testid={`img-professional-${professional.id}`}
      />
      <CardContent className="p-4">
        <h3 className="font-bold text-sm mb-1" data-testid={`text-professional-name-${professional.id}`}>
          {professional.name}
        </h3>
        
        {professional.speciality && (
          <p className="text-xs text-muted-foreground mb-1" data-testid={`text-professional-speciality-${professional.id}`}>
            {professional.speciality}
          </p>
        )}
        
        {professional.experience && (
          <p className="text-xs text-muted-foreground mb-2" data-testid={`text-professional-experience-${professional.id}`}>
            {professional.experience} Years of Experience
          </p>
        )}
        
        {professional.rating && (
          <div className="flex items-center" data-testid={`rating-professional-${professional.id}`}>
            <div className="flex mr-1">
              {renderStars(parseFloat(professional.rating))}
            </div>
            <span className="text-xs text-muted-foreground">
              {professional.rating}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
