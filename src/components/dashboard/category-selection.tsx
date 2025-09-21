
"use client";

import type { Interest } from './create-page-dialog';
import { Button } from '@/components/ui/button';

interface CategorySelectionProps {
  categories: Interest[];
  selectedCategories: string[];
  onSelectCategory: (categoryName: string) => void;
}

export function CategorySelection({ categories, selectedCategories, onSelectCategory }: CategorySelectionProps) {
  return (
    <div className="mt-24 flex flex-wrap gap-2">
      {categories.map((category) => (
        <Button
          key={category.id}
          type="button"
          variant={selectedCategories.includes(category.name) ? 'default' : 'outline'}
          size="sm"
          onClick={() => onSelectCategory(category.name)}
        >
          {category.name}
        </Button>
      ))}
    </div>
  );
}
