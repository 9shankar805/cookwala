import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";

export default function Cuisines() {
  const { data: cuisines, isLoading } = useQuery({
    queryKey: ["/api/cuisines"],
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-cuisines-title">
            Cuisines
          </h1>
          <p className="text-muted-foreground text-lg" data-testid="text-cuisines-subtitle">
            Explore our diverse range of worldwide cuisines
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12" data-testid="loading-cuisines">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        )}

        {/* Cuisines Grid */}
        {!isLoading && cuisines && cuisines.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cuisines.map((cuisine) => (
              <Link
                key={cuisine.id}
                href={`/menu?cuisine=${cuisine.id}`}
                className="block"
                data-testid={`link-cuisine-${cuisine.id}`}
              >
                <div className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <img
                    src={cuisine.imageUrl || "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800"}
                    alt={`${cuisine.name} cuisine`}
                    className="w-full h-64 object-cover"
                    data-testid={`img-cuisine-${cuisine.id}`}
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2" data-testid={`text-cuisine-name-${cuisine.id}`}>
                      {cuisine.name} Cuisine Cooks and Chefs
                    </h3>
                    <p className="text-muted-foreground mb-4" data-testid={`text-cuisine-description-${cuisine.id}`}>
                      {cuisine.description || `Book ${cuisine.name} Cooks and Chefs at Home for Birthdays, House Parties, Special Occasions and Private Meals.`}
                    </p>
                    <Button
                      className="w-full"
                      data-testid={`button-view-cuisine-${cuisine.id}`}
                    >
                      View {cuisine.name} Dishes
                    </Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* No Results */}
        {!isLoading && (!cuisines || cuisines.length === 0) && (
          <div className="text-center py-12" data-testid="no-cuisines-found">
            <p className="text-muted-foreground text-lg">No cuisines available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
