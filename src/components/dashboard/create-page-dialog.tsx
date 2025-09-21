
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp, getDocs } from 'firebase/firestore';

const createPageSchema = z.object({
  name: z.string().min(1, 'Page name is required'),
  category: z.string().min(1, 'Please select a category'),
});

type CreatePageFormValues = z.infer<typeof createPageSchema>;

interface CreatePageDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  userId: string;
  onPageCreated: () => void;
}

export function CreatePageDialog({ isOpen, setIsOpen, userId, onPageCreated }: CreatePageDialogProps) {
  const { toast } = useToast();
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePageFormValues>({
    resolver: zodResolver(createPageSchema),
    defaultValues: { name: '', category: '' },
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const interestsCollection = collection(db, 'interests');
        const interestsSnapshot = await getDocs(interestsCollection);
        const categoriesList = interestsSnapshot.docs.map(doc => doc.data().name as string);
        setCategories(categoriesList);
      } catch (error) {
        console.error("Error fetching categories: ", error);
        toast({
          title: "Error",
          description: "Could not fetch page categories.",
          variant: "destructive",
        });
      }
    };

    if (isOpen) {
      fetchCategories();
    }
  }, [isOpen, toast]);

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
      reset();
      setIsOpen(false);
      onPageCreated();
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
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat, index) => (
                        <SelectItem key={index} value={cat}>
                        {cat}
                        </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
             {errors.category && <p className="col-span-4 text-red-500 text-sm text-right">{errors.category.message}</p>}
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
