import { Button } from "@/components/ui/button";
import { Code, Megaphone, Palette, TrendingUp, Globe, MoreHorizontal } from "lucide-react";

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "todos", label: "Todos", icon: Globe },
  { id: "tecnologia", label: "Tecnologia", icon: Code },
  { id: "marketing", label: "Marketing", icon: Megaphone },
  { id: "design", label: "Design", icon: Palette },
  { id: "negocios", label: "Negócios", icon: TrendingUp },
  { id: "outros", label: "Outros", icon: MoreHorizontal },
];

export default function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" data-testid="category-filter">
      {categories.map((category) => {
        const Icon = category.icon;
        const isSelected = selectedCategory === category.id;
        
        return (
          <Button
            key={category.id}
            variant={isSelected ? "default" : "outline"}
            size="sm"
            onClick={() => {
              console.log(`Category changed to: ${category.id}`);
              onCategoryChange(category.id);
            }}
            className="gap-2"
            data-testid={`button-category-${category.id}`}
          >
            <Icon className="h-4 w-4" />
            {category.label}
          </Button>
        );
      })}
    </div>
  );
}
