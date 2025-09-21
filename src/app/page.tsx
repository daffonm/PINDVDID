import { Hero } from '@/components/sections/hero';
import { Cta } from '@/components/sections/cta';
import { ScrollAnimator } from '@/components/ui/scroll-animator';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const influencers = [
  {
    id: 'influencer-clippers',
    shape: 'rounded-2xl',
  },
  {
    id: 'influencer-selena',
    shape: 'rounded-3xl',
  },
  {
    id: 'influencer-makeup',
    shape: 'rounded-full',
  },
  {
    id: 'influencer-hbo',
    shape: 'rounded-2xl',
  },
  {
    id: 'influencer-comedy-central',
    shape: 'rounded-2xl',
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
        <div className="bg-muted py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                The only link in bio trusted by 70M+
                <br />
                <span className="text-accent">influencers</span>
              </h2>
            </div>
            <div className="mt-16 flex justify-center space-x-2 sm:space-x-4 md:space-x-6">
              {influencers.map((influencer) => {
                const image = getImage(influencer.id);
                if (!image) return null;
                return (
                  <div
                    key={influencer.id}
                    className="flex-shrink-0"
                  >
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={192}
                      height={192}
                      className={`h-28 w-28 object-cover shadow-lg sm:h-40 sm:w-40 md:h-48 md:w-48 ${influencer.shape}`}
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </ScrollAnimator>
    </>
  );
}
