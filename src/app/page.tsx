import { Hero } from '@/components/sections/hero';
import { Cta } from '@/components/sections/cta';
import { ScrollAnimator } from '@/components/ui/scroll-animator';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Instagram, Youtube, Twitter } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const creators = [
  {
    username: '@dearaya',
    avatarId: 'creator-dearaya',
    stats: {
      following: '1.2k',
      followers: '1.5M',
      posts: '2.3k',
    },
    bio: 'Full-time Creator',
    contact: 'Ristya',
    bgColor: 'bg-pink-100',
  },
  {
    username: '@faranov',
    avatarId: 'creator-faranov',
    stats: {
      following: '800',
      followers: '950k',
      posts: '1.8k',
    },
    bio: 'Creativepreneur',
    contact: 'Han',
    bgColor: 'bg-blue-100',
  },
  {
    username: '@wiraz',
    avatarId: 'creator-wiraz',
    stats: {
      following: '2.5k',
      followers: '2.1M',
      posts: '3.1k',
    },
    bio: 'Digital Nomad',
    contact: 'Wira',
    bgColor: 'bg-green-100',
  },
  {
    username: '@sinta',
    avatarId: 'creator-sinta',
    stats: {
      following: '500',
      followers: '500k',
      posts: '1.2k',
    },
    bio: 'Tech Reviewer',
    contact: 'Sinta',
    bgColor: 'bg-purple-100',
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
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              See how our creators use Lynk to set the new standard for their
              business.
            </h2>
          </div>
          <div className="relative flex justify-center items-center -space-x-8 md:-space-x-12 lg:-space-x-16">
            {creators.map((creator, index) => {
              const avatar = getImage(creator.avatarId);
              return (
                <div
                  key={creator.username}
                  className="w-48 md:w-64 bg-white border-4 border-gray-800 rounded-3xl shadow-2xl transition-transform duration-300 hover:scale-105 hover:z-10"
                  style={{ zIndex: index }}
                >
                  <div className={`p-4 rounded-t-3xl ${creator.bgColor}`}>
                    <div className="relative mx-auto w-20 h-20">
                      {avatar && (
                        <Image
                          src={avatar.imageUrl}
                          alt={creator.username}
                          width={80}
                          height={80}
                          className="rounded-full border-2 border-white"
                          data-ai-hint={avatar.imageHint}
                        />
                      )}
                    </div>
                    <div className="text-center mt-2">
                      <p className="font-bold text-gray-800 text-lg">
                        {creator.username}
                      </p>
                      <div className="flex justify-center space-x-4 text-sm text-gray-600 mt-1">
                        <span>
                          <span className="font-bold">
                            {creator.stats.following}
                          </span>{' '}
                          Following
                        </span>
                        <span>
                          <span className="font-bold">
                            {creator.stats.followers}
                          </span>{' '}
                          Followers
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-2">
                        {creator.bio}
                      </p>
                    </div>
                  </div>
                  <div className="p-4 bg-white rounded-b-3xl">
                    <div className="flex justify-center space-x-4 my-2 text-gray-600">
                      <Instagram className="h-5 w-5 hover:text-primary" />
                      <Youtube className="h-5 w-5 hover:text-primary" />
                      <Twitter className="h-5 w-5 hover:text-primary" />
                    </div>
                    <Button className="w-full mt-4">
                      Contact {creator.contact}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollAnimator>
    </>
  );
}