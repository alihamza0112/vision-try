import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export interface CollectionCardProps {
  title: string;
  description: string;
  image: string;
  itemCount: number;
  onExplore?: () => void;
}

export default function CollectionCard({
  title,
  description,
  itemCount,
  image,
  onExplore,
}: CollectionCardProps) {
  return (
    <Card className="overflow-hidden group hover-elevate transition-all duration-300" data-testid={`card-collection-${title}`}>
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          data-testid={`img-collection-${title}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="font-heading font-bold text-2xl mb-2" data-testid={`text-collection-title-${title}`}>
            {title}
          </h3>
          <p className="text-sm text-white/90 mb-1" data-testid={`text-collection-desc-${title}`}>
            {description}
          </p>
          <p className="text-xs text-white/70 mb-4" data-testid={`text-collection-count-${title}`}>
            {itemCount} Styles Available
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={onExplore}
            className="gap-2 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
            data-testid={`button-explore-${title}`}
          >
            Explore Collection
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
