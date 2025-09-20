"use client";

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface SignUpStep4Props {
    onContinue: () => void;
}

export function SignUpStep4({ onContinue }: SignUpStep4Props) {
  return (
    <>
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold">What are your interests?</h1>
        <p className="text-balance text-muted-foreground">
          Select your interests to personalize your experience.
        </p>
      </div>
      <RadioGroup defaultValue="food" className="grid gap-4 mt-4">
        <Label
          htmlFor="food"
          className="flex items-center space-x-2 border rounded-md p-3 cursor-pointer has-[:checked]:bg-accent"
        >
          <RadioGroupItem value="food" id="food" />
          <span>Food</span>
        </Label>
        <Label
          htmlFor="photography"
          className="flex items-center space-x-2 border rounded-md p-3 cursor-pointer has-[:checked]:bg-accent"
        >
          <RadioGroupItem value="photography" id="photography" />
          <span>Photography</span>
        </Label>
      </RadioGroup>
      <Button type="button" className="w-full mt-6" onClick={onContinue}>
        Continue
      </Button>
    </>
  );
}
