"use client";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SignUpStep2Props {
    onContinue: () => void;
}

export function SignUpStep2({ onContinue }: SignUpStep2Props) {
  return (
    <>
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold">Create a password</h1>
        <p className="text-balance text-muted-foreground">
          Make sure it's a good one!
        </p>
      </div>
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="confirm-password">Confirm Password</Label>
          <Input id="confirm-password" type="password" required />
        </div>
        <Button type="button" className="w-full" onClick={onContinue}>
          Continue
        </Button>
      </div>
    </>
  );
}
