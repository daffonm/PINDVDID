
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

const createPageSchema = z.object({
  name: z.string().min(1, 'Page name is required'),
  category: z.string(),
});

type CreatePageFormValues = z.infer<typeof createPageSchema>;

interface CreatePageDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  userId: string;
  onPageCreated: () => void;
}

interface Interest {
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
    defaultValues: { name: '', category: 'Any' },
  });
  
  const selectedCategory = watch('category');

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

  const handleSelectCategory = (categoryName: string) => {
    setValue('category', categoryName, { shouldValidate: true });
    setIsBrowsingCategories(false);
  };

  const onSubmit = async (data: CreatePageFormValues) => {
    setIsLoading(true);
    try {
      await addDoc(collection(db, `users/${userId}/createdPages`), {
        ...data,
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
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <Input id="name" {...field} className="col-span-3" />
              )}
            />
            {errors.name && <p className="col-span-4 text-red-500 text-sm text-right">{errors.name.message}</p>}
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="category" className="text-right pt-2.5">
              Category
            </Label>
            <div className="col-span-3">
              <div className="flex items-center">
                <p className="text-sm text-muted-foreground">{selectedCategory}</p>
                <Button variant="link" type="button" className="p-0 h-auto ml-auto" onClick={() => setIsBrowsingCategories(!isBrowsingCategories)}>
                  Browse Category
                </Button>
              </div>
              {isBrowsingCategories && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      type="button"
                      variant={selectedCategory === category.name ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleSelectCategory(category.name)}
                    >
                      {category.name}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create Page'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
