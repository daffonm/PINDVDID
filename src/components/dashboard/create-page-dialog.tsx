
"use client";

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import { CategorySelection } from './category-selection';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, Trash2 } from 'lucide-react';

const createPageSchema = z.object({
  name: z.string().min(1, 'Page name is required'),
  categories: z.array(z.string()),
});

type CreatePageFormValues = z.infer<typeof createPageSchema>;

interface CreatePageDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  userId: string;
  onPageCreated: () => void;
}

export interface Interest {
    id: string;
    name: string;
}

export function CreatePageDialog({ isOpen, setIsOpen, userId, onPageCreated }: CreatePageDialogProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isBrowsingCategories, setIsBrowsingCategories] = useState(false);
  const [categories, setCategories] = useState<Interest[]>([]);
  
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CreatePageFormValues>({
    resolver: zodResolver(createPageSchema),
    defaultValues: { name: '', categories: [] },
  });
  
  const selectedCategories = watch('categories');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesCollection = collection(db, 'interests');
        const categoriesSnapshot = await getDocs(categoriesCollection);
        const categoriesList = categoriesSnapshot.docs.map(doc => ({ id: doc.id, name: doc.data().name as string }));
        setCategories(categoriesList);
      } catch (error) {
        console.error("Error fetching categories: ", error);
      }
    };

    fetchCategories();
  }, []);

  const toggleCategory = (categoryName: string) => {
    const newCategories = selectedCategories.includes(categoryName)
      ? selectedCategories.filter((c) => c !== categoryName)
      : [...selectedCategories, categoryName];
    setValue('categories', newCategories, { shouldValidate: true });
  };

  const clearCategories = () => {
    setValue('categories', [], { shouldValidate: true });
  }

  const onSubmit = async (data: CreatePageFormValues) => {
    setIsLoading(true);
    try {
      await addDoc(collection(db, `users/${userId}/createdPages`), {
        name: data.name,
        categories: data.categories,
        buyCount: 0,
        clickCount: 0,
        viewCount: 0,
        createdAt: serverTimestamp(),
      });
      toast({
        title: "Success!",
        description: "Your new page has been created.",
      });
      onPageCreated();
      reset();
      setIsOpen(false);
      setIsBrowsingCategories(false);
    } catch (error) {
      console.error("Error creating page: ", error);
      toast({
        title: "Error",
        description: "Failed to create the page. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (!open) {
        setIsBrowsingCategories(false);
        reset();
      }
    }}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create a New Page</DialogTitle>
          <DialogDescription>
            Give your new page a name and assign it to a category.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">
              Name
            </Label>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <Input id="name" {...field} />
              )}
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
                <Label>Category</Label>
                {selectedCategories.length > 0 ? (
                  <Button variant="ghost" size="icon" type="button" className="p-0 h-auto" onClick={clearCategories}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                ) : (
                  <Button variant="link" type="button" className="p-0 h-auto" onClick={() => setIsBrowsingCategories(!isBrowsingCategories)}>
                    Browse Category
                  </Button>
                )}
            </div>
            <div className="flex items-center min-h-[40px] rounded-md border border-input p-2">
              {selectedCategories.length === 0 ? (
                <p className="text-sm text-muted-foreground">Any</p>
              ) : (
                <ScrollArea className="w-full whitespace-nowrap">
                    <div className="flex space-x-2">
                        {selectedCategories.map((category) => (
                        <Badge key={category} variant="secondary" className="flex items-center gap-1.5">
                            {category}
                            <button type="button" onClick={() => toggleCategory(category)} className="rounded-full hover:bg-black/10">
                                <X className="h-3 w-3" />
                            </button>
                        </Badge>
                        ))}
                    </div>
                    <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white dark:from-zinc-950"></div>
                </ScrollArea>
              )}
            </div>
          </div>
          
          {isBrowsingCategories && (
            <CategorySelection 
                categories={categories}
                selectedCategories={selectedCategories}
                onSelectCategory={toggleCategory}
            />
          )}

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => {
              setIsOpen(false);
              setIsBrowsingCategories(false);
              reset();
            }}>Cancel</Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create Page'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
