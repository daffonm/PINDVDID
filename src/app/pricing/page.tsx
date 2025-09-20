import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Check, Info } from 'lucide-react';

const plans = [
  {
    name: 'Personal',
    price: 'Rp 36,000',
    description: 'per month',
    features: [
      '6 GB storage',
      'Unlimited pages',
      'Basic analytics',
      '1,000 monthly visits',
    ],
    buttonText: 'Get Personal',
    badge: 'Save 10%',
    variant: 'default',
  },
  {
    name: 'Premium',
    price: 'Rp 64,000',
    description: 'per month',
    features: [
      '15 GB storage',
      'Sell digital products',
      'Advanced analytics',
      '5,000 monthly visits',
    ],
    buttonText: 'Get Premium',
    badge: 'Save 20%',
    variant: 'default',
  },
  {
    name: 'Business',
    price: 'Rp 120,000',
    description: 'per month',
    features: [
      '50 GB storage',
      'Sell digital products',
      'Advanced analytics',
      '20,000 monthly visits',
    ],
    buttonText: 'Get Business',
    badge: 'Save 25%',
    variant: 'default',
  },
  {
    name: 'Commerce',
    price: 'Rp 240,000',
    description: 'per month',
    features: [
      '200 GB storage',
      '0% transaction fee',
      'Advanced analytics',
      '100,000 monthly visits',
    ],
    buttonText: 'Get Commerce',
    badge: 'Save 30%',
    variant: 'default',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Contact us for a quote',
    features: [
      'Unlimited storage',
      'Dedicated support',
      'Advanced security',
      'Custom integrations',
    ],
    buttonText: 'Learn More',
    badge: 'Best Value',
    variant: 'primary',
  },
];

export default function PricingPage() {
  return (
    <div className="bg-background text-foreground">
      <div className="container mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            There is a plan for you
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose a plan today and unlock a powerful bundle of features. Or
            start with our free plan.
          </p>
        </div>

        <div className="mt-16 flex items-center justify-center space-x-4">
          <span className="font-medium">
            Pay yearly to get 64% off
          </span>
          <Switch id="payment-frequency" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 shadow-lg ${
                plan.variant === 'primary'
                  ? 'border-primary bg-card'
                  : 'border-border bg-card'
              }`}
            >
              <div className="absolute top-0 right-0 -mt-4 -mr-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {plan.badge}
                </div>
              </div>

              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="ml-2 text-muted-foreground">
                  {plan.description}
                </span>
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="mr-3 h-6 w-6 flex-shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Button
                  className="w-full"
                  size="lg"
                  variant={
                    plan.variant === 'primary' ? 'default' : 'outline'
                  }
                >
                  {plan.buttonText}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
