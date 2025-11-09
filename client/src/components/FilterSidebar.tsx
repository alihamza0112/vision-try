import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { X, Glasses } from "lucide-react";
import { useState } from "react";

interface FilterOption {
  id: string;
  label: string;
  icon?: string;
}

interface FilterSidebarProps {
  onFilterChange?: (filters: any) => void;
}

export default function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  const styles: FilterOption[] = [
    { id: 'aviator', label: 'Aviator' },
    { id: 'wayfarer', label: 'Wayfarer' },
    { id: 'round', label: 'Round' },
    { id: 'cat-eye', label: 'Cat-Eye' },
    { id: 'rectangle', label: 'Rectangle' },
  ];

  const materials: FilterOption[] = [
    { id: 'acetate', label: 'Acetate' },
    { id: 'metal', label: 'Metal' },
    { id: 'titanium', label: 'Titanium' },
  ];

  const colors: FilterOption[] = [
    { id: 'black', label: 'Black' },
    { id: 'gold', label: 'Gold' },
    { id: 'silver', label: 'Silver' },
    { id: 'tortoiseshell', label: 'Tortoiseshell' },
    { id: 'red', label: 'Red' },
  ];

  const toggleFilter = (type: 'style' | 'material' | 'color', id: string) => {
    const setters = {
      style: setSelectedStyles,
      material: setSelectedMaterials,
      color: setSelectedColors,
    };
    const getters = {
      style: selectedStyles,
      material: selectedMaterials,
      color: selectedColors,
    };

    const current = getters[type];
    const updated = current.includes(id)
      ? current.filter(item => item !== id)
      : [...current, id];
    
    setters[type](updated);
    onFilterChange?.({ styles: selectedStyles, materials: selectedMaterials, colors: selectedColors });
  };

  const clearFilters = () => {
    setSelectedStyles([]);
    setSelectedMaterials([]);
    setSelectedColors([]);
    setPriceRange([0, 500]);
    onFilterChange?.({});
  };

  const totalFilters = selectedStyles.length + selectedMaterials.length + selectedColors.length;

  return (
    <Card className="p-6 sticky top-20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Glasses className="h-5 w-5" />
          <h2 className="font-heading font-semibold text-lg" data-testid="text-filter-title">
            Filters
          </h2>
          {totalFilters > 0 && (
            <Badge variant="secondary" data-testid="badge-filter-count">
              {totalFilters}
            </Badge>
          )}
        </div>
        {totalFilters > 0 && (
          <button
            onClick={clearFilters}
            className="text-sm text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md"
            data-testid="button-clear-filters"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-heading font-medium text-sm mb-3" data-testid="text-style-filter">
            Frame Style
          </h3>
          <div className="space-y-2">
            {styles.map(style => (
              <div key={style.id} className="flex items-center gap-2">
                <Checkbox
                  id={`style-${style.id}`}
                  checked={selectedStyles.includes(style.id)}
                  onCheckedChange={() => toggleFilter('style', style.id)}
                  data-testid={`checkbox-style-${style.id}`}
                />
                <Label
                  htmlFor={`style-${style.id}`}
                  className="text-sm font-body cursor-pointer"
                  data-testid={`label-style-${style.id}`}
                >
                  {style.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading font-medium text-sm mb-3" data-testid="text-material-filter">
            Material
          </h3>
          <div className="space-y-2">
            {materials.map(material => (
              <div key={material.id} className="flex items-center gap-2">
                <Checkbox
                  id={`material-${material.id}`}
                  checked={selectedMaterials.includes(material.id)}
                  onCheckedChange={() => toggleFilter('material', material.id)}
                  data-testid={`checkbox-material-${material.id}`}
                />
                <Label
                  htmlFor={`material-${material.id}`}
                  className="text-sm font-body cursor-pointer"
                  data-testid={`label-material-${material.id}`}
                >
                  {material.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading font-medium text-sm mb-3" data-testid="text-color-filter">
            Color
          </h3>
          <div className="space-y-2">
            {colors.map(color => (
              <div key={color.id} className="flex items-center gap-2">
                <Checkbox
                  id={`color-${color.id}`}
                  checked={selectedColors.includes(color.id)}
                  onCheckedChange={() => toggleFilter('color', color.id)}
                  data-testid={`checkbox-color-${color.id}`}
                />
                <Label
                  htmlFor={`color-${color.id}`}
                  className="text-sm font-body cursor-pointer"
                  data-testid={`label-color-${color.id}`}
                >
                  {color.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading font-medium text-sm mb-3" data-testid="text-price-filter">
            Price Range
          </h3>
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={500}
            step={10}
            className="mb-2"
            data-testid="slider-price"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span data-testid="text-price-min">${priceRange[0]}</span>
            <span data-testid="text-price-max">${priceRange[1]}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
