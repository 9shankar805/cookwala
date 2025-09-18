import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Filter, X } from "lucide-react";
import { useState } from "react";

interface FilterBarProps {
  cuisines: Array<{ id: string; name: string }>;
  filters: {
    cuisineId: string;
    isVeg?: boolean;
    isRecommended: boolean;
    search: string;
  };
  onFilterChange: (filters: Partial<typeof filters>) => void;
}

export default function FilterBar({ cuisines, filters, onFilterChange }: FilterBarProps) {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const activeFiltersCount = [
    filters.cuisineId,
    filters.isVeg !== undefined,
    filters.isRecommended,
  ].filter(Boolean).length;

  const clearAllFilters = () => {
    onFilterChange({
      cuisineId: "",
      isVeg: undefined,
      isRecommended: false,
    });
  };

  const clearFilter = (filterKey: string) => {
    if (filterKey === "cuisineId") {
      onFilterChange({ cuisineId: "" });
    } else if (filterKey === "isVeg") {
      onFilterChange({ isVeg: undefined });
    } else if (filterKey === "isRecommended") {
      onFilterChange({ isRecommended: false });
    }
  };

  return (
    <div className="space-y-4 mb-8" data-testid="filter-bar">
      {/* Main Filter Row */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Cuisine Filter */}
        <div className="min-w-[200px]">
          <Select
            value={filters.cuisineId}
            onValueChange={(value) => onFilterChange({ cuisineId: value })}
          >
            <SelectTrigger data-testid="select-cuisine-filter">
              <SelectValue placeholder="Select Cuisines" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="" data-testid="select-all-cuisines">
                All Cuisines
              </SelectItem>
              {cuisines.map((cuisine) => (
                <SelectItem
                  key={cuisine.id}
                  value={cuisine.id}
                  data-testid={`select-cuisine-${cuisine.id}`}
                >
                  {cuisine.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Diet Filter */}
        <div className="flex items-center gap-4 bg-card px-4 py-2 rounded-lg border">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 border-2 border-green-600 rounded-sm bg-green-100" />
            <Label htmlFor="veg-filter" className="text-sm font-medium" data-testid="label-veg-filter">
              Veg
            </Label>
            <Switch
              id="veg-filter"
              checked={filters.isVeg === true}
              onCheckedChange={(checked) => 
                onFilterChange({ isVeg: checked ? true : undefined })
              }
              data-testid="switch-veg-filter"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 border-2 border-red-600 rounded-sm bg-red-100" />
            <Label htmlFor="nonveg-filter" className="text-sm font-medium" data-testid="label-nonveg-filter">
              Non-Veg
            </Label>
            <Switch
              id="nonveg-filter"
              checked={filters.isVeg === false}
              onCheckedChange={(checked) => 
                onFilterChange({ isVeg: checked ? false : undefined })
              }
              data-testid="switch-nonveg-filter"
            />
          </div>
        </div>

        {/* Quick Filters */}
        <div className="flex items-center gap-2">
          <Label htmlFor="recommended-filter" className="text-sm font-medium" data-testid="label-recommended-filter">
            Recommended Dishes
          </Label>
          <Switch
            id="recommended-filter"
            checked={filters.isRecommended}
            onCheckedChange={(checked) => onFilterChange({ isRecommended: checked })}
            data-testid="switch-recommended-filter"
          />
        </div>

        {/* Advanced Filters Toggle */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
          className="gap-2"
          data-testid="button-advanced-filters"
        >
          <Filter className="h-4 w-4" />
          Filters
          {activeFiltersCount > 0 && (
            <Badge variant="secondary" className="ml-1" data-testid="badge-active-filters">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>

        {/* Clear Filters */}
        {activeFiltersCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="gap-2 text-muted-foreground hover:text-foreground"
            data-testid="button-clear-filters"
          >
            <X className="h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      {/* Advanced Filters */}
      {showAdvancedFilters && (
        <Card data-testid="card-advanced-filters">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Label htmlFor="fried-filter" className="text-sm font-medium" data-testid="label-fried-filter">
                  Fried Items
                </Label>
                <Switch
                  id="fried-filter"
                  checked={false}
                  onCheckedChange={(checked) => {
                    // This would need additional filter handling
                    console.log("Fried filter:", checked);
                  }}
                  data-testid="switch-fried-filter"
                />
              </div>

              <Select defaultValue="">
                <SelectTrigger className="w-[180px]" data-testid="select-ingredients-filter">
                  <SelectValue placeholder="Filter by Ingredient" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="" data-testid="select-no-ingredient">
                    No ingredient filter
                  </SelectItem>
                  <SelectItem value="paneer" data-testid="select-ingredient-paneer">
                    Contains Paneer
                  </SelectItem>
                  <SelectItem value="chicken" data-testid="select-ingredient-chicken">
                    Contains Chicken
                  </SelectItem>
                  <SelectItem value="dairy-free" data-testid="select-ingredient-dairy-free">
                    Dairy Free
                  </SelectItem>
                  <SelectItem value="gluten-free" data-testid="select-ingredient-gluten-free">
                    Gluten Free
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Filters Display */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap items-center gap-2" data-testid="active-filters">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          
          {filters.cuisineId && (
            <Badge
              variant="secondary"
              className="gap-1"
              data-testid="badge-active-cuisine"
            >
              {cuisines.find(c => c.id === filters.cuisineId)?.name}
              <button
                onClick={() => clearFilter("cuisineId")}
                className="hover:bg-secondary-foreground/20 rounded-full p-0.5"
                data-testid="button-clear-cuisine"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          {filters.isVeg === true && (
            <Badge
              variant="secondary"
              className="gap-1 border-green-200 bg-green-50 text-green-700"
              data-testid="badge-active-veg"
            >
              Vegetarian
              <button
                onClick={() => clearFilter("isVeg")}
                className="hover:bg-green-200 rounded-full p-0.5"
                data-testid="button-clear-veg"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          {filters.isVeg === false && (
            <Badge
              variant="secondary"
              className="gap-1 border-red-200 bg-red-50 text-red-700"
              data-testid="badge-active-nonveg"
            >
              Non-Vegetarian
              <button
                onClick={() => clearFilter("isVeg")}
                className="hover:bg-red-200 rounded-full p-0.5"
                data-testid="button-clear-nonveg"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          {filters.isRecommended && (
            <Badge
              variant="secondary"
              className="gap-1 border-amber-200 bg-amber-50 text-amber-700"
              data-testid="badge-active-recommended"
            >
              Recommended
              <button
                onClick={() => clearFilter("isRecommended")}
                className="hover:bg-amber-200 rounded-full p-0.5"
                data-testid="button-clear-recommended"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
