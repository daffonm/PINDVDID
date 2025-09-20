"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowLeft } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function AuthenticationPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [signUpStep, setSignUpStep] = useState(1);

  const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);
  const authImage = getImage('auth-image');
  const authUiImage = getImage('auth-ui-screenshot');

  const handleSignUpClick = () => {
    setIsSignUp(true);
    setSignUpStep(1);
  };

  const handleSignInClick = () => {
    setIsSignUp(false);
  };

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 xl:min-h-screen">
      <div className="relative flex items-center justify-center py-12">
        <Link
          href="/"
          className="absolute top-8 left-8 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <div className="mx-auto grid w-[350px] gap-6">
          {!isSignUp ? (
            <>
              <div className="grid gap-2 text-center">
                <h1 className="text-3xl font-bold">Sign into your account</h1>
              </div>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <Link
                      href="/forgot-password"
                      className="ml-auto inline-block text-sm underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <Input id="password" type="password" required />
                </div>
                <Button type="submit" className="w-full">
                  Sign In
                </Button>
                <Button variant="outline" className="w-full">
                  <svg
                    className="mr-2 h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fab"
                    data-icon="google"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 488 512"
                  >
                    <path
                      fill="currentColor"
                      d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-72.2 68.7C321.7 99.6 288.7 84 248 84c-84.3 0-152.3 68.1-152.3 152S163.7 388 248 388c97.2 0 130.3-72.9 134.5-109.3H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"
                    ></path>
                  </svg>
                  Sign in with Google
                </Button>
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" />
                  <Label htmlFor="remember">Remember this browser for 2 weeks</Label>
                </div>
              </div>
              <div className="mt-4 text-center text-sm">
                Need an PINDVD Account?{' '}
                <button onClick={handleSignUpClick} className="underline">
                  Create an account
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-center items-center space-x-2 mb-8">
                  <div className={`w-2 h-2 rounded-full ${signUpStep === 1 ? 'bg-foreground' : 'bg-muted'}`}></div>
                  <div className={`w-2 h-2 rounded-full ${signUpStep === 2 ? 'bg-foreground' : 'bg-muted'}`}></div>
                  <div className={`w-2 h-2 rounded-full ${signUpStep === 3 ? 'bg-foreground' : 'bg-muted'}`}></div>
                  <div className={`w-2 h-2 rounded-full ${signUpStep === 4 ? 'bg-foreground' : 'bg-muted'}`}></div>
                  <div className={`w-2 h-2 rounded-full ${signUpStep === 5 ? 'bg-foreground' : 'bg-muted'}`}></div>
              </div>

              {signUpStep === 1 && (
                <>
                  <div className="grid gap-2 text-center">
                    <h1 className="text-3xl font-bold">Create an account</h1>
                    <p className="text-balance text-muted-foreground">
                        Enter your email below to create your account
                    </p>
                  </div>
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" onClick={() => setSignUpStep(2)}>
                      Continue
                    </Button>
                  </div>
                </>
              )}
               {signUpStep === 2 && (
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
                        <Button type="submit" className="w-full" onClick={() => setSignUpStep(3)}>
                            Continue
                        </Button>
                    </div>
                </>
               )}
                {signUpStep === 3 && (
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
                        <Button type="submit" className="w-full" onClick={() => setSignUpStep(4)}>
                            Continue
                        </Button>
                    </div>
                </>
               )}
                {signUpStep === 4 && (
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
                    <Button type="submit" className="w-full mt-6" onClick={() => setSignUpStep(5)}>
                        Continue
                    </Button>
                </>
                )}
               {signUpStep === 5 && (
                <>
                  <div className="grid gap-2 text-center">
                    <h1 className="text-3xl font-bold">You're all set!</h1>
                    <p className="text-balance text-muted-foreground">
                        Click below to finish creating your account.
                    </p>
                  </div>
                  <Button type="submit" className="w-full" onClick={() => setIsSignUp(false)}>
                    Finish
                  </Button>
                </>
               )}

              <div className="mt-4 text-center text-sm">
                Already have an account?{' '}
                <button onClick={handleSignInClick} className="underline">
                  Sign In
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        <div className="absolute inset-0 bg-blue-100/50 flex flex-col items-center justify-center p-10 text-center">
          <div className="space-y-4">
             <h2 className="text-4xl font-bold text-gray-800">Quickly launch high-converting landing pages</h2>
          </div>
           {authImage && (
             <div className="relative mt-8 w-64 h-64">
                <Image
                    src={authImage.imageUrl}
                    alt={authImage.description}
                    width={256}
                    height={256}
                    className="rounded-full object-cover border-4 border-white shadow-lg"
                    data-ai-hint={authImage.imageHint}
                />
             </div>
           )}
           {authUiImage && (
            <div className="relative mt-8">
               <Image
                    src={authUiImage.imageUrl}
                    alt={authUiImage.description}
                    width={500}
                    height={300}
                    className="rounded-lg shadow-2xl border-4 border-gray-200"
                    data-ai-hint={authUiImage.imageHint}
                />
            </div>
           )}
        </div>
      </div>
    </div>
  );
}
