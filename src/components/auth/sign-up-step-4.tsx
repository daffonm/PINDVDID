"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const interests = ['Food', 'Photography', 'Technology', 'Travel', 'Art', 'Gaming'];

export function SignUpStep4() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  return (
    <>
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold">What are your interests?</h1>
        <p className="text-balance text-muted-foreground">
          Select your interests to personalize your experience.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2 mt-8">
        {interests.map((interest) => (
          <Button
            key={interest}
            variant={selectedInterests.includes(interest) ? 'default' : 'outline'}
            onClick={() => toggleInterest(interest)}
          >
            {interest}
          </Button>
        ))}
      </div>
    </>
  );
}
