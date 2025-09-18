import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import ProfessionalCard from "@/components/ProfessionalCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Professionals() {
  const [selectedService, setSelectedService] = useState<string>("");

  const { data: professionals, isLoading } = useQuery({
    queryKey: ["/api/professionals", selectedService],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedService) params.append("serviceId", selectedService);
      
      const response = await fetch(`/api/professionals?${params}`);
      if (!response.ok) throw new Error("Failed to fetch professionals");
      return response.json();
    },
  });

  const { data: services } = useQuery({
    queryKey: ["/api/services"],
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-professionals-title">
            Top Rated Professionals
          </h1>
          <p className="text-muted-foreground text-lg mb-8" data-testid="text-professionals-subtitle">
            Trained, Verified and Background Checked
          </p>

          {/* Service Filter */}
          <div className="max-w-xs mx-auto">
            <Select
              value={selectedService}
              onValueChange={setSelectedService}
              data-testid="select-service-filter"
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="" data-testid="select-all-services">
                  All Services
                </SelectItem>
                {services?.map((service) => (
                  <SelectItem
                    key={service.id}
                    value={service.id}
                    data-testid={`select-service-${service.id}`}
                  >
                    {service.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12" data-testid="loading-professionals">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        )}

        {/* Professionals Grid */}
        {!isLoading && professionals && professionals.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {professionals.map((professional) => (
              <ProfessionalCard
                key={professional.id}
                professional={professional}
                data-testid={`card-professional-${professional.id}`}
              />
            ))}
          </div>
        )}

        {/* No Results */}
        {!isLoading && (!professionals || professionals.length === 0) && (
          <div className="text-center py-12" data-testid="no-professionals-found">
            <p className="text-muted-foreground text-lg">
              {selectedService 
                ? "No professionals found for the selected service." 
                : "No professionals available at the moment."
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
