import { Hero } from '@/components/sections/hero';
import { Cta } from '@/components/sections/cta';
import { ScrollAnimator } from '@/components/ui/scroll-animator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    title: 'Innovative Branding',
    description:
      'We craft brand identities that resonate with your audience and stand the test of time.',
    imageId: 'innovative-branding',
  },
  {
    title: 'Market Positioning',
    description:
      'Let us position your company to lead in the competitive tech and innovation landscape.',
    imageId: 'market-positioning',
  },
  {
    title: 'Scaling Strategies',
    description:
      'Our expertise helps you scale your brand from a startup to a global powerhouse.',
    imageId: 'scaling-strategies',
  },
];

export default function Home() {
  const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);

  return (
    <>
      <Hero />
      <ScrollAnimator>
        <Cta />
      </ScrollAnimator>
      <ScrollAnimator>
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const image = getImage(feature.imageId);
              return (
                <Card key={index} className="flex flex-col">
                  <CardHeader>
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        width={600}
                        height={400}
                        className="rounded-t-lg object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                    <CardTitle className="pt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </ScrollAnimator>
    </>
  );
}
