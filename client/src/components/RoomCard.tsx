import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wifi, Tv, Wind, Coffee, Users } from "lucide-react";

interface RoomCardProps {
  title: string;
  price: number;
  image: string;
  capacity: string;
  features: string[];
  onSelect: () => void;
}

export default function RoomCard({
  title,
  price,
  image,
  capacity,
  features,
  onSelect,
}: RoomCardProps) {
  const featureIcons: { [key: string]: any } = {
    "Free Wi-Fi": Wifi,
    "Smart TV": Tv,
    "Air Conditioning": Wind,
    "Mini Bar": Coffee,
  };

  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-200" data-testid={`card-room-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          data-testid={`img-room-${title.toLowerCase().replace(/\s+/g, '-')}`}
        />
      </div>
      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xl font-semibold" data-testid={`text-room-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>{title}</h3>
          <Badge variant="secondary" className="flex items-center gap-1 shrink-0" data-testid={`badge-capacity-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            <Users className="h-3 w-3" />
            {capacity}
          </Badge>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-primary" data-testid={`text-price-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            ${price}
          </span>
          <span className="text-sm text-muted-foreground">/ night</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {features.map((feature, index) => {
            const Icon = featureIcons[feature];
            return (
              <div
                key={index}
                className="flex items-center gap-1 text-sm text-muted-foreground"
                data-testid={`feature-${title.toLowerCase().replace(/\s+/g, '-')}-${index}`}
              >
                {Icon && <Icon className="h-4 w-4" />}
                <span>{feature}</span>
              </div>
            );
          })}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={onSelect}
          className="w-full"
          variant="outline"
          data-testid={`button-select-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Select Room
        </Button>
      </CardFooter>
    </Card>
  );
}
