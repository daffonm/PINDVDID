
"use client";

import { useFormContext } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import type { SignUpSchema } from '@/lib/validation/auth';

const interests = ['Food', 'Photography', 'Technology', 'Travel', 'Art', 'Gaming'];

export function SignUpStep4() {
  const { control, setValue, watch } = useFormContext<SignUpSchema>();
  const selectedInterests = watch('interests') || [];

  const toggleInterest = (interest: string) => {
    const newInterests = selectedInterests.includes(interest)
      ? selectedInterests.filter((i) => i !== interest)
      : [...selectedInterests, interest];
    setValue('interests', newInterests, { shouldValidate: true });
  };

  return (
    <>
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold">What are your interests?</h1>
        <p className="text-balance text-muted-foreground">
          Select your interests to personalize your experience.
        </p>
      </div>
      <FormField
        control={control}
        name="interests"
        render={() => (
          <FormItem>
            <FormControl>
                <div className="flex flex-wrap justify-center gap-2 mt-8">
                {interests.map((interest) => (
                    <Button
                    key={interest}
                    type="button"
                    variant={selectedInterests.includes(interest) ? 'default' : 'outline'}
                    onClick={() => toggleInterest(interest)}
                    >
                    {interest}
                    </Button>
                ))}
                </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
}

    