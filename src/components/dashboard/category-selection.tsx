
"use client";

import type { Interest } from './create-page-dialog';
import { Button } from '@/components/ui/button';

interface CategorySelectionProps {
  categories: Interest[];
  selectedCategory: string;
  onSelectCategory: (categoryName: string) => void;
}

export function CategorySelection({ categories, selectedCategory, onSelectCategory }: CategorySelectionProps) {
  return (
    <div className="mt-10 flex flex-wrap gap-2">
      {categories.map((category) => (
        <Button
          key={category.id}
          type="button"
          variant={selectedCategory === category.name ? 'default' : 'outline'}
          size="sm"
          onClick={() => onSelectCategory(category.name)}
        >
          {category.name}
        </Button>
      ))}
    </div>
  );
}
