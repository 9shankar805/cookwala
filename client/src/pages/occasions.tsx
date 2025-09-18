import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import OccasionCard from "@/components/OccasionCard";

export default function Occasions() {
  const { data: occasions, isLoading } = useQuery({
    queryKey: ["/api/occasions"],
  });

  // Group occasions by category
  const occasionsByCategory = occasions?.reduce((acc: any, occasion: any) => {
    const category = occasion.category || "other";
    if (!acc[category]) acc[category] = [];
    acc[category].push(occasion);
    return acc;
  }, {}) || {};

  const categoryTitles = {
    upcoming: "Upcoming Events",
    special: "Special Occasions",
    wedding: "Wedding Events",
    other: "Other Occasions",
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-occasions-title">
            Occasions
          </h1>
          <p className="text-muted-foreground text-lg" data-testid="text-occasions-subtitle">
            We cater to all kinds of celebrations and events
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12" data-testid="loading-occasions">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        )}

        {/* Occasions by Category */}
        {!isLoading && Object.keys(occasionsByCategory).length > 0 && (
          <div className="space-y-16">
            {Object.entries(occasionsByCategory).map(([category, occasions]) => (
              <section key={category} data-testid={`section-${category}`}>
                <div className="text-center mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4" data-testid={`text-${category}-title`}>
                    {categoryTitles[category as keyof typeof categoryTitles]}
                  </h2>
                </div>
                
                <div className={`grid gap-6 ${
                  category === "wedding" 
                    ? "grid-cols-2 md:grid-cols-4 lg:grid-cols-8" 
                    : category === "upcoming"
                    ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
                    : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                }`}>
                  {(occasions as any[]).map((occasion) => (
                    <OccasionCard
                      key={occasion.id}
                      occasion={occasion}
                      size={category === "wedding" ? "small" : "default"}
                      data-testid={`card-occasion-${occasion.id}`}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* No Results */}
        {!isLoading && occasions?.length === 0 && (
          <div className="text-center py-12" data-testid="no-occasions-found">
            <p className="text-muted-foreground text-lg">No occasions found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
