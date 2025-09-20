"use client";

import { CheckCircle2 } from "lucide-react";

export function SignUpStep5() {
  return (
    <>
      <div className="grid gap-2 text-center">
        <div className="flex justify-center mb-4">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
        </div>
        <h1 className="text-3xl font-bold">You're all set!</h1>
        <p className="text-balance text-muted-foreground">
          Click below to finish creating your account.
        </p>
      </div>
    </>
  );
}
