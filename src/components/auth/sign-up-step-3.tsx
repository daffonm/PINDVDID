"use client";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SignUpStep3Props {
    onContinue: () => void;
}

export function SignUpStep3({ onContinue }: SignUpStep3Props) {
  return (
    <>
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold">Tell us about yourself</h1>
        <p className="text-balance text-muted-foreground">
          Help us create your personalized experience
        </p>
      </div>
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" placeholder="Your unique username" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Your full name" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input id="phone" placeholder="Your phone number" required />
        </div>
        <Button type="button" className="w-full" onClick={onContinue}>
          Continue
        </Button>
      </div>
    </>
  );
}
