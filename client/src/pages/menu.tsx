import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import DishCard from "@/components/DishCard";
import FilterBar from "@/components/FilterBar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export default function Menu() {
  const [filters, setFilters] = useState({
    cuisineId: "",
    isVeg: undefined as boolean | undefined,
    isRecommended: false,
    search: "",
  });

  const { data: dishes, isLoading } = useQuery({
    queryKey: ["/api/dishes", filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.cuisineId) params.append("cuisineId", filters.cuisineId);
      if (filters.isVeg !== undefined) params.append("isVeg", filters.isVeg.toString());
      if (filters.isRecommended) params.append("isRecommended", "true");
      if (filters.search) params.append("search", filters.search);

      const response = await fetch(`/api/dishes?${params}`);
      if (!response.ok) throw new Error("Failed to fetch dishes");
      return response.json();
    },
  });

  const { data: cuisines } = useQuery({
    queryKey: ["/api/cuisines"],
  });

  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleSearch = (searchTerm: string) => {
    setFilters(prev => ({ ...prev, search: searchTerm }));
  };

  // Group dishes by cuisine
  const dishesByCuisine = dishes?.reduce((acc: any, dish: any) => {
    const cuisineName = cuisines?.find((c: any) => c.id === dish.cuisineId)?.name || "Other";
    if (!acc[cuisineName]) acc[cuisineName] = [];
    acc[cuisineName].push(dish);
    return acc;
  }, {}) || {};

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-menu-title">
            Menu
          </h1>
          <p className="text-muted-foreground text-lg mb-8" data-testid="text-menu-subtitle">
            COOX offers 500+ dishes across 30+ worldwide cuisines
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search dishes..."
              className="pl-10"
              value={filters.search}
              onChange={(e) => handleSearch(e.target.value)}
              data-testid="input-search-dishes"
            />
          </div>
        </div>

        {/* Filter Bar */}
        <FilterBar
          cuisines={cuisines || []}
          filters={filters}
          onFilterChange={handleFilterChange}
        />

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12" data-testid="loading-dishes">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        )}

        {/* No Results */}
        {!isLoading && dishes?.length === 0 && (
          <div className="text-center py-12" data-testid="no-dishes-found">
            <p className="text-muted-foreground text-lg">No dishes found matching your criteria.</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => setFilters({ cuisineId: "", isVeg: undefined, isRecommended: false, search: "" })}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Dishes by Cuisine */}
        {!isLoading && Object.keys(dishesByCuisine).length > 0 && (
          <div className="space-y-12">
            {Object.entries(dishesByCuisine).map(([cuisineName, dishes]) => (
              <section key={cuisineName} data-testid={`section-cuisine-${cuisineName.replace(/\s+/g, '-').toLowerCase()}`}>
                <h2 className="text-2xl font-bold text-foreground mb-6" data-testid={`text-cuisine-title-${cuisineName.replace(/\s+/g, '-').toLowerCase()}`}>
                  {cuisineName}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(dishes as any[]).map((dish) => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      data-testid={`card-dish-${dish.id}`}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
