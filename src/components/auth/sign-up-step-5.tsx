"use client";

import { Button } from '@/components/ui/button';

interface SignUpStep5Props {
    onFinish: () => void;
}

export function SignUpStep5({ onFinish }: SignUpStep5Props) {
  return (
    <>
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold">You're all set!</h1>
        <p className="text-balance text-muted-foreground">
          Click below to finish creating your account.
        </p>
      </div>
      <Button type="button" className="w-full" onClick={onFinish}>
        Finish
      </Button>
    </>
  );
}
