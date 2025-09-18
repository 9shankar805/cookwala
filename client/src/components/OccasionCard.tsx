import { Card, CardContent } from "@/components/ui/card";

interface OccasionCardProps {
  occasion: {
    id: string;
    name: string;
    description?: string;
    imageUrl?: string;
    date?: string;
  };
  size?: "default" | "small";
  "data-testid"?: string;
}

export default function OccasionCard({ 
  occasion, 
  size = "default",
  "data-testid": testId 
}: OccasionCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString("en-US", { month: "short" });
    return `${day} ${month}`;
  };

  return (
    <Card 
      className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer" 
      data-testid={testId}
    >
      <img
        src={occasion.imageUrl || "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400"}
        alt={occasion.name}
        className={`w-full object-cover ${size === "small" ? "h-24" : "h-32"}`}
        data-testid={`img-occasion-${occasion.id}`}
      />
      <CardContent className={size === "small" ? "p-3" : "p-4"}>
        <h3 
          className={`font-bold mb-1 ${size === "small" ? "text-xs" : "text-sm"}`}
          data-testid={`text-occasion-name-${occasion.id}`}
        >
          {occasion.name}
        </h3>
        {occasion.date && (
          <p 
            className={`text-accent font-semibold ${size === "small" ? "text-xs" : "text-sm"}`}
            data-testid={`text-occasion-date-${occasion.id}`}
          >
            {formatDate(occasion.date)}
          </p>
        )}
        {occasion.description && size === "default" && (
          <p 
            className="text-muted-foreground text-xs mt-2 line-clamp-2"
            data-testid={`text-occasion-description-${occasion.id}`}
          >
            {occasion.description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
