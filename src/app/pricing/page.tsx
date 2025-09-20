import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Check, Dumbbell, Globe, ShoppingCart, Workflow } from 'lucide-react';

const plans = [
  {
    name: 'Personal',
    icon: <Globe className="h-6 w-6" />,
    popular: false,
    bestFor: '',
    description: 'Create your home on the web with a custom domain name.',
    price: '36,000',
    originalPrice: '44,700',
    billingDesc: 'per month, Rp 432,000 for your first year,',
    billingDesc2: 'then Rp 536,400 billed annually, excl. taxes',
    buttonText: 'Get Personal',
    storage: '6 GB',
    features: [
      'Unlimited pages, posts, users, and visitors',
      'Free domain for one year',
      'Ad-free browsing experience for your visitors',
      'Dozens of premium themes',
      'Support from our expert team',
      'Stats',
      'Install plugins',
    ],
    buttonVariant: 'default',
  },
  {
    name: 'Premium',
    icon: <Dumbbell className="h-6 w-6" />,
    popular: true,
    bestFor: '',
    description: 'Build a unique website with powerful design tools.',
    price: '72,000',
    originalPrice: '89,400',
    billingDesc: 'per month, Rp 864,000 for your first year,',
    billingDesc2: 'then Rp 1,072,800 billed annually, excl. taxes',
    buttonText: 'Get Premium',
    storage: '13 GB',
    features: [
      'Unlimited pages, posts, users, and visitors',
      'Free domain for one year',
      'Ad-free browsing experience for your visitors',
      'All premium themes',
      'Fast support from our expert team',
      'Premium stats',
      'Install plugins',
      'Customize fonts and colors sitewide',
      'Connect Google Analytics',
      'Upload videos',
    ],
    buttonVariant: 'default',
  },
  {
    name: 'Business',
    icon: <Workflow className="h-6 w-6" />,
    popular: false,
    bestFor: 'Best for devs',
    description:
      'Unlock the power of WordPress with the managed hosting platform built by WordPress experts.',
    price: '240,000',
    originalPrice: '299,000',
    billingDesc: 'per month, Rp 2,880,000 for your first year,',
    billingDesc2: 'then Rp 3,576,000 billed annually, excl. taxes',
    buttonText: 'Get Business',
    storage: '50 GB',
    features: [
      'Unlimited pages, posts, users, and visitors',
      'Free domain for one year',
      'Switch between a collection of premium design themes.',
      'All premium themes',
      'Priority 24/7 support from our expert team',
      'Premium stats',
      'Install plugins',
      'Customize fonts and colors sitewide',
      'Connect Google Analytics',
      'Upload videos',
      'SFTP/SSH, WP-CLI, Git commands, and GitHub Deployments',
    ],
    buttonVariant: 'default',
  },
  {
    name: 'Commerce',
    icon: <ShoppingCart className="h-6 w-6" />,
    popular: false,
    bestFor: 'woo',
    description:
      'Create a powerful online store with built-in premium extensions.',
    price: '425,000',
    originalPrice: '534,000',
    billingDesc: 'per month, Rp 5,100,000 for your first year,',
    billingDesc2: 'then Rp 6,408,000 billed annually, excl. taxes',
    buttonText: 'Get Commerce',
    storage: '50 GB',
    features: [
      'Unlimited pages, posts, users, and visitors',
      'Free domain for one year',
      'Ad-free browsing experience for your visitors',
      'All premium and store themes',
      'Priority 24/7 support from our expert team',
      'Premium stats',
      'Install plugins',
      'Customize fonts and colors sitewide',
      'Connect Google Analytics',
      'Upload videos',
      'SFTP/SSH, WP-CLI, Git commands, and GitHub Deployments',
      'eCommerce tools and optimized WooCommerce experience',
    ],
    buttonVariant: 'default',
  },
];

const enterprisePlan = {
  name: 'Enterprise',
  description:
    'The ease and flexibility of WordPress with unmatched scalability, security and data-driven capabilities.',
  price: 'Starting at $25,000/year',
  buttonText: 'Learn More',
  buttonVariant: 'outline',
  sponsors: [
    'slack',
    'samsung',
    'tc',
    'vogue',
    'voxmedia',
    'meta',
    'time',
    'intuit',
    'siriusxm',
    'aljazeera',
    'news-corp',
    'abercrombie',
    'capgemini',
    'conde-nast',
  ],
};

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
          <Select defaultValue="yearly">
            <SelectTrigger className="w-[220px]">
              <SelectValue placeholder="Select payment frequency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yearly">Pay yearly up to 64% off</SelectItem>
              <SelectItem value="monthly">Pay monthly</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl border-2 p-6 shadow-lg ${
                plan.popular
                  ? 'border-primary'
                  : 'border-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 transform rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">
                  Popular
                </div>
              )}
               {plan.bestFor && !plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 transform rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
                  {plan.bestFor}
                </div>
              )}
              
              <div className="flex items-center space-x-2">
                {plan.icon}
                <h3 className="text-2xl font-bold">{plan.name}</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              
              <div className="mt-6 rounded-lg bg-green-100 p-2 text-center text-sm text-green-800 font-semibold">
                Special Offer
              </div>

              <div className="mt-4 text-center">
                <span className="text-4xl font-bold">
                  Rp{plan.price}
                </span>
                <span className="ml-1 text-lg text-muted-foreground line-through">
                  {plan.originalPrice}
                </span>
                <p className="mt-2 text-xs text-muted-foreground">{plan.billingDesc}</p>
                <p className="text-xs text-muted-foreground">{plan.billingDesc2}</p>
              </div>

              <Button className="mt-6 w-full" size="lg">
                {plan.buttonText}
              </Button>
              <Separator className="my-6" />
              
              <ul className="space-y-4 text-sm">
                <li className='font-bold'>{plan.storage} storage</li>
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="mr-3 h-5 w-5 flex-shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

            </div>
          ))}
          <div className="relative flex flex-col rounded-xl border-2 border-border p-6 shadow-lg">
            <div className="flex items-center space-x-2">
              <h3 className="text-2xl font-bold">{enterprisePlan.name}</h3>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{enterprisePlan.description}</p>
            <div className='mt-auto'>
              <p className="mt-6 text-sm font-semibold">{enterprisePlan.price}</p>
              <Button className="mt-4 w-full" size="lg" variant={enterprisePlan.buttonVariant as any}>
                {enterprisePlan.buttonText}
              </Button>
              <Separator className="my-6" />
              <div className="grid grid-cols-4 gap-x-4 gap-y-2">
                {enterprisePlan.sponsors.map((sponsor) => (
                  <div key={sponsor} className="text-center text-xs text-muted-foreground font-semibold">
                    {sponsor.replace('-', ' & ')}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
