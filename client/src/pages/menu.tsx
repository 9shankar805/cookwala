import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import DishCard from "@/components/DishCard";
import FilterBar from "@/components/FilterBar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Filter, Star, Clock, Users } from "lucide-react";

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

  // Mock data for demonstration
  const mockDishes = [
    {
      id: "1",
      name: "Butter Chicken",
      description: "Creamy tomato-based curry with tender chicken pieces",
      price: 350,
      imageUrl: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400",
      isVeg: false,
      isRecommended: true,
      cuisineId: "1",
      prepTime: 45,
      servings: 4,
      rating: 4.8
    },
    {
      id: "2",
      name: "Paneer Butter Masala",
      description: "Rich and creamy paneer curry in tomato gravy",
      price: 280,
      imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400",
      isVeg: true,
      isRecommended: true,
      cuisineId: "1",
      prepTime: 30,
      servings: 4,
      rating: 4.7
    },
    {
      id: "3",
      name: "Chicken Biryani",
      description: "Aromatic basmati rice with spiced chicken and herbs",
      price: 420,
      imageUrl: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=400",
      isVeg: false,
      isRecommended: true,
      cuisineId: "1",
      prepTime: 60,
      servings: 6,
      rating: 4.9
    },
    {
      id: "4",
      name: "Hakka Noodles",
      description: "Stir-fried noodles with vegetables and soy sauce",
      price: 220,
      imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400",
      isVeg: true,
      isRecommended: false,
      cuisineId: "2",
      prepTime: 25,
      servings: 3,
      rating: 4.5
    },
    {
      id: "5",
      name: "Chicken Manchurian",
      description: "Crispy chicken balls in tangy Indo-Chinese sauce",
      price: 320,
      imageUrl: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400",
      isVeg: false,
      isRecommended: false,
      cuisineId: "2",
      prepTime: 35,
      servings: 4,
      rating: 4.6
    },
    {
      id: "6",
      name: "Margherita Pizza",
      description: "Classic pizza with fresh mozzarella, tomatoes and basil",
      price: 380,
      imageUrl: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400",
      isVeg: true,
      isRecommended: true,
      cuisineId: "3",
      prepTime: 20,
      servings: 2,
      rating: 4.4
    },
    {
      id: "7",
      name: "Masala Dosa",
      description: "Crispy rice crepe filled with spiced potato curry",
      price: 180,
      imageUrl: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400",
      isVeg: true,
      isRecommended: true,
      cuisineId: "4",
      prepTime: 25,
      servings: 2,
      rating: 4.6
    },
    {
      id: "8",
      name: "Chicken Tikka",
      description: "Grilled marinated chicken pieces with aromatic spices",
      price: 320,
      imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400",
      isVeg: false,
      isRecommended: true,
      cuisineId: "1",
      prepTime: 40,
      servings: 3,
      rating: 4.7
    },
    {
      id: "9",
      name: "Pasta Alfredo",
      description: "Creamy white sauce pasta with herbs and parmesan",
      price: 350,
      imageUrl: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400",
      isVeg: true,
      isRecommended: false,
      cuisineId: "3",
      prepTime: 30,
      servings: 2,
      rating: 4.3
    },
    {
      id: "10",
      name: "Fish Curry",
      description: "Traditional South Indian fish curry with coconut",
      price: 380,
      imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
      isVeg: false,
      isRecommended: false,
      cuisineId: "4",
      prepTime: 35,
      servings: 4,
      rating: 4.5
    },
    {
      id: "11",
      name: "Dal Tadka",
      description: "Yellow lentils tempered with cumin and spices",
      price: 180,
      imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
      isVeg: true,
      isRecommended: true,
      cuisineId: "1",
      prepTime: 25,
      servings: 4,
      rating: 4.4
    },
    {
      id: "12",
      name: "Chicken Fried Rice",
      description: "Wok-fried rice with chicken and vegetables",
      price: 280,
      imageUrl: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
      isVeg: false,
      isRecommended: false,
      cuisineId: "2",
      prepTime: 20,
      servings: 3,
      rating: 4.3
    },
    {
      id: "13",
      name: "Garlic Naan",
      description: "Soft bread with garlic and butter",
      price: 80,
      imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400",
      isVeg: true,
      isRecommended: true,
      cuisineId: "1",
      prepTime: 15,
      servings: 2,
      rating: 4.6
    },
    {
      id: "14",
      name: "Chicken Caesar Salad",
      description: "Fresh lettuce with grilled chicken and caesar dressing",
      price: 320,
      imageUrl: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
      isVeg: false,
      isRecommended: false,
      cuisineId: "5",
      prepTime: 15,
      servings: 2,
      rating: 4.2
    },
    {
      id: "15",
      name: "Sambar Rice",
      description: "South Indian rice with lentil curry",
      price: 200,
      imageUrl: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400",
      isVeg: true,
      isRecommended: true,
      cuisineId: "4",
      prepTime: 30,
      servings: 3,
      rating: 4.5
    },
    {
      id: "16",
      name: "Chicken Lasagna",
      description: "Layered pasta with chicken and cheese",
      price: 420,
      imageUrl: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400",
      isVeg: false,
      isRecommended: true,
      cuisineId: "3",
      prepTime: 45,
      servings: 4,
      rating: 4.7
    },
    {
      id: "17",
      name: "Veg Fried Rice",
      description: "Colorful fried rice with mixed vegetables",
      price: 220,
      imageUrl: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400",
      isVeg: true,
      isRecommended: false,
      cuisineId: "2",
      prepTime: 18,
      servings: 3,
      rating: 4.1
    },
    {
      id: "18",
      name: "Mutton Curry",
      description: "Spicy mutton curry with aromatic spices",
      price: 450,
      imageUrl: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400",
      isVeg: false,
      isRecommended: true,
      cuisineId: "1",
      prepTime: 60,
      servings: 4,
      rating: 4.8
    },
    {
      id: "19",
      name: "Idli Sambar",
      description: "Steamed rice cakes with lentil curry",
      price: 120,
      imageUrl: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400",
      isVeg: true,
      isRecommended: true,
      cuisineId: "4",
      prepTime: 20,
      servings: 2,
      rating: 4.4
    },
    {
      id: "20",
      name: "Chicken Sandwich",
      description: "Grilled chicken sandwich with fresh vegetables",
      price: 180,
      imageUrl: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=400",
      isVeg: false,
      isRecommended: false,
      cuisineId: "5",
      prepTime: 12,
      servings: 1,
      rating: 4.0
    },
    {
      id: "21",
      name: "Rajma Rice",
      description: "Kidney beans curry served with basmati rice",
      price: 220,
      imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400",
      isVeg: true,
      isRecommended: true,
      cuisineId: "1",
      prepTime: 35,
      servings: 3,
      rating: 4.5
    },
    {
      id: "22",
      name: "Chicken Momos",
      description: "Steamed dumplings filled with spiced chicken",
      price: 180,
      imageUrl: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400",
      isVeg: false,
      isRecommended: false,
      cuisineId: "2",
      prepTime: 25,
      servings: 2,
      rating: 4.3
    },
    {
      id: "23",
      name: "Carbonara Pasta",
      description: "Creamy pasta with bacon and parmesan cheese",
      price: 380,
      imageUrl: "https://images.unsplash.com/photo-1588013273468-315900bafd4d?w=400",
      isVeg: false,
      isRecommended: true,
      cuisineId: "3",
      prepTime: 25,
      servings: 2,
      rating: 4.6
    },
    {
      id: "24",
      name: "Coconut Rice",
      description: "Fragrant rice cooked with coconut and curry leaves",
      price: 160,
      imageUrl: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400",
      isVeg: true,
      isRecommended: false,
      cuisineId: "4",
      prepTime: 20,
      servings: 3,
      rating: 4.2
    },
    {
      id: "25",
      name: "Grilled Chicken",
      description: "Herb-marinated grilled chicken breast",
      price: 350,
      imageUrl: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400",
      isVeg: false,
      isRecommended: true,
      cuisineId: "5",
      prepTime: 30,
      servings: 2,
      rating: 4.4
    },
    {
      id: "26",
      name: "Chole Bhature",
      description: "Spicy chickpea curry with fried bread",
      price: 200,
      imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400",
      isVeg: true,
      isRecommended: true,
      cuisineId: "1",
      prepTime: 40,
      servings: 2,
      rating: 4.7
    },
    {
      id: "27",
      name: "Sweet & Sour Chicken",
      description: "Crispy chicken in tangy sweet and sour sauce",
      price: 320,
      imageUrl: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400",
      isVeg: false,
      isRecommended: false,
      cuisineId: "2",
      prepTime: 30,
      servings: 3,
      rating: 4.3
    },
    {
      id: "28",
      name: "Risotto",
      description: "Creamy Italian rice with mushrooms and herbs",
      price: 400,
      imageUrl: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400",
      isVeg: true,
      isRecommended: true,
      cuisineId: "3",
      prepTime: 35,
      servings: 2,
      rating: 4.5
    },
    {
      id: "29",
      name: "Vada Pav",
      description: "Mumbai street food - spiced potato fritter in bun",
      price: 60,
      imageUrl: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400",
      isVeg: true,
      isRecommended: false,
      cuisineId: "4",
      prepTime: 15,
      servings: 1,
      rating: 4.1
    },
    {
      id: "30",
      name: "Fish & Chips",
      description: "Crispy battered fish with golden fries",
      price: 380,
      imageUrl: "https://images.unsplash.com/photo-1544982503-9f984c14501a?w=400",
      isVeg: false,
      isRecommended: false,
      cuisineId: "5",
      prepTime: 25,
      servings: 2,
      rating: 4.2
    }
  ];

  const mockCuisines = [
    { id: "1", name: "North Indian" },
    { id: "2", name: "Chinese" },
    { id: "3", name: "Italian" },
    { id: "4", name: "South Indian" },
    { id: "5", name: "Continental" }
  ];

  // Use mock data if API data is not available
  const displayDishes = dishes?.length ? dishes : mockDishes;
  const displayCuisines = cuisines?.length ? cuisines : mockCuisines;

  // Filter dishes based on current filters
  const filteredDishes = displayDishes.filter((dish: any) => {
    if (filters.cuisineId && dish.cuisineId !== filters.cuisineId) return false;
    if (filters.isVeg !== undefined && dish.isVeg !== filters.isVeg) return false;
    if (filters.isRecommended && !dish.isRecommended) return false;
    if (filters.search && !dish.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  // Group dishes by cuisine
  const dishesByCuisine = filteredDishes.reduce((acc: any, dish: any) => {
    const cuisineName = displayCuisines.find((c: any) => c.id === dish.cuisineId)?.name || "Other";
    if (!acc[cuisineName]) acc[cuisineName] = [];
    acc[cuisineName].push(dish);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Menu
          </h1>
          <p className="text-muted-foreground text-lg mb-8">
            Cookwala offers 500+ dishes across 30+ worldwide cuisines
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search dishes..."
              className="pl-10 h-12"
              value={filters.search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <Button
              variant={filters.isRecommended ? "default" : "outline"}
              size="sm"
              onClick={() => handleFilterChange({ isRecommended: !filters.isRecommended })}
              className="gap-2"
            >
              <Star className="h-4 w-4" />
              Recommended
            </Button>
            <Button
              variant={filters.isVeg === true ? "default" : "outline"}
              size="sm"
              onClick={() => handleFilterChange({ isVeg: filters.isVeg === true ? undefined : true })}
              className="gap-2"
            >
              🥬 Vegetarian
            </Button>
            <Button
              variant={filters.isVeg === false ? "default" : "outline"}
              size="sm"
              onClick={() => handleFilterChange({ isVeg: filters.isVeg === false ? undefined : false })}
              className="gap-2"
            >
              🍖 Non-Veg
            </Button>
          </div>

          {/* Cuisine Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <Button
              variant={!filters.cuisineId ? "default" : "outline"}
              size="sm"
              onClick={() => handleFilterChange({ cuisineId: "" })}
            >
              All Cuisines
            </Button>
            {displayCuisines.map((cuisine: any) => (
              <Button
                key={cuisine.id}
                variant={filters.cuisineId === cuisine.id ? "default" : "outline"}
                size="sm"
                onClick={() => handleFilterChange({ cuisineId: cuisine.id })}
              >
                {cuisine.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Active Filters */}
        {(filters.search || filters.cuisineId || filters.isVeg !== undefined || filters.isRecommended) && (
          <div className="mb-6">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              {filters.search && (
                <Badge variant="secondary" className="gap-1">
                  Search: {filters.search}
                  <button onClick={() => handleFilterChange({ search: "" })} className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
              {filters.cuisineId && (
                <Badge variant="secondary" className="gap-1">
                  {displayCuisines.find((c: any) => c.id === filters.cuisineId)?.name}
                  <button onClick={() => handleFilterChange({ cuisineId: "" })} className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
              {filters.isVeg !== undefined && (
                <Badge variant="secondary" className="gap-1">
                  {filters.isVeg ? "Vegetarian" : "Non-Vegetarian"}
                  <button onClick={() => handleFilterChange({ isVeg: undefined })} className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
              {filters.isRecommended && (
                <Badge variant="secondary" className="gap-1">
                  Recommended
                  <button onClick={() => handleFilterChange({ isRecommended: false })} className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setFilters({ cuisineId: "", isVeg: undefined, isRecommended: false, search: "" })}
                className="text-xs"
              >
                Clear All
              </Button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        )}

        {/* No Results */}
        {!isLoading && filteredDishes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-4">No dishes found matching your criteria.</p>
            <Button
              variant="outline"
              onClick={() => setFilters({ cuisineId: "", isVeg: undefined, isRecommended: false, search: "" })}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Dishes by Cuisine */}
        {!isLoading && Object.keys(dishesByCuisine).length > 0 && (
          <div className="space-y-12">
            {Object.entries(dishesByCuisine).map(([cuisineName, dishes]) => (
              <section key={cuisineName}>
                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                  {cuisineName}
                  <Badge variant="secondary">{(dishes as any[]).length} dishes</Badge>
                </h2>
                
                <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
                  {(dishes as any[]).map((dish) => (
                    <Card key={dish.id} className="overflow-hidden hover:shadow-lg transition-shadow w-[calc(50%-8px)] md:min-w-[280px] flex-shrink-0">
                      <div className="relative">
                        <img
                          src={dish.imageUrl}
                          alt={dish.name}
                          className="w-full h-48 object-cover"
                        />
                        {dish.isRecommended && (
                          <Badge className="absolute top-2 left-2 bg-orange-500">
                            <Star className="h-3 w-3 mr-1" />
                            Recommended
                          </Badge>
                        )}
                        <Badge
                          variant={dish.isVeg ? "secondary" : "destructive"}
                          className="absolute top-2 right-2"
                        >
                          {dish.isVeg ? "🥬 Veg" : "🍖 Non-Veg"}
                        </Badge>
                      </div>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-lg">{dish.name}</h3>
                          <span className="text-lg font-bold text-primary">₹{dish.price}</span>
                        </div>
                        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                          {dish.description}
                        </p>
                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {dish.prepTime} min
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            Serves {dish.servings}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            {dish.rating}
                          </div>
                        </div>

                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center bg-muted/50 rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4">Can't find what you're looking for?</h3>
          <p className="text-muted-foreground mb-6">
            Our chefs can prepare custom dishes based on your preferences
          </p>
          <Button 
            size="lg" 
            className="gap-2"
            onClick={() => window.open('https://wa.me/919876543210?text=Hi, I need help with custom dishes and menu planning', '_blank')}
          >
            <span>Contact Chef</span>
          </Button>
        </div>
      </div>
    </div>
  );
}