import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DishCardProps {
  dish: {
    id: string;
    name: string;
    description?: string;
    isVeg: boolean;
    isRecommended?: boolean;
    isFried?: boolean;
    ingredients?: string[];
    allergens?: string[];
  };
  "data-testid"?: string;
}

export default function DishCard({ dish, "data-testid": testId }: DishCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-200" data-testid={testId}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            {/* Veg/Non-Veg Indicator */}
            <div
              className={`w-4 h-4 border-2 rounded-sm flex items-center justify-center ${
                dish.isVeg 
                  ? "border-green-600 bg-green-50" 
                  : "border-red-600 bg-red-50"
              }`}
              data-testid={`indicator-${dish.isVeg ? 'veg' : 'non-veg'}-${dish.id}`}
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  dish.isVeg ? "bg-green-600" : "bg-red-600"
                }`}
              />
            </div>
            
            <h3 className="font-semibold text-lg" data-testid={`text-dish-name-${dish.id}`}>
              {dish.name}
            </h3>
          </div>
          
          <div className="flex flex-col gap-1">
            {dish.isRecommended && (
              <Badge variant="secondary" className="text-xs" data-testid={`badge-recommended-${dish.id}`}>
                Recommended
              </Badge>
            )}
            {dish.isFried && (
              <Badge variant="outline" className="text-xs" data-testid={`badge-fried-${dish.id}`}>
                Fried
              </Badge>
            )}
          </div>
        </div>
        
        {dish.description && (
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2" data-testid={`text-dish-description-${dish.id}`}>
            {dish.description}
          </p>
        )}
        
        {dish.ingredients && dish.ingredients.length > 0 && (
          <div className="mb-2" data-testid={`ingredients-${dish.id}`}>
            <p className="text-xs font-medium text-muted-foreground mb-1">Main Ingredients:</p>
            <p className="text-xs text-muted-foreground">
              {dish.ingredients.slice(0, 3).join(", ")}
              {dish.ingredients.length > 3 && "..."}
            </p>
          </div>
        )}
        
        {dish.allergens && dish.allergens.length > 0 && (
          <div className="mb-2" data-testid={`allergens-${dish.id}`}>
            <p className="text-xs font-medium text-amber-600 mb-1">Allergens:</p>
            <p className="text-xs text-amber-600">
              {dish.allergens.join(", ")}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
