import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ServicePage() {
  const serviceImage = PlaceHolderImages.find(
    (img) => img.id === 'service-digital-marketing'
  );

  return (
    <div className="container mx-auto py-24 px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl font-bold tracking-tight">
            Optimizing Digital Marketing
          </h1>
          <div className="relative w-24 h-1 bg-muted rounded-full"></div>
          <p className="text-muted-foreground text-lg">
            Connect your brand through billions of users in various effective
            internet marketing channels.
          </p>
          <Button size="lg">Connect with us</Button>
        </div>
        <div>
          {serviceImage && (
            <Image
              src={serviceImage.imageUrl}
              alt={serviceImage.description}
              width={600}
              height={400}
              className="rounded-lg"
              data-ai-hint={serviceImage.imageHint}
            />
          )}
        </div>
      </div>
    </div>
  );
}
