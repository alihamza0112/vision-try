import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, ShoppingCart } from "lucide-react";
import { useState } from "react";

export interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  color?: string;
  material?: string;
  onTryOn?: (id: string) => void;
  onAddToCart?: (id: string) => void;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  category,
  color,
  material,
  onTryOn,
  onAddToCart,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="group overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-2 hover:border-primary/20"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-square bg-muted overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          data-testid={`img-product-${id}`}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex items-center justify-center gap-2 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Button
            size="sm"
            variant="default"
            onClick={() => onTryOn?.(id)}
            className="gap-2 shadow-lg"
            data-testid={`button-tryon-${id}`}
          >
            <Eye className="h-4 w-4" />
            Try On
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onAddToCart?.(id)}
            className="gap-2 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 shadow-lg"
            data-testid={`button-addcart-${id}`}
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
        {category && (
          <Badge className="absolute top-3 left-3 shadow-md" data-testid={`badge-category-${id}`}>
            {category}
          </Badge>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-heading font-bold text-lg mb-2 group-hover:text-primary transition-colors" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        <div className="flex items-center justify-between">
          <p className="font-heading font-bold text-xl text-primary" data-testid={`text-product-price-${id}`}>
            ${price.toFixed(2)}
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {material && <span className="px-2 py-1 rounded-full bg-muted" data-testid={`text-material-${id}`}>{material}</span>}
            {color && <span className="px-2 py-1 rounded-full bg-muted" data-testid={`text-color-${id}`}>{color}</span>}
          </div>
        </div>
      </div>
    </Card>
  );
}
