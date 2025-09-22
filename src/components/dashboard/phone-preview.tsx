

'use client';

import { Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { DocumentData } from 'firebase/firestore';

interface PhonePreviewProps {
    username?: string | null;
    blocks?: DocumentData[];
    loading?: boolean;
}

export function PhonePreview({ username = 'user', blocks = [], loading = false }: PhonePreviewProps) {

  const renderBlock = (block: DocumentData) => {
    const style = block.style || {};

    const getYouTubeEmbedUrl = (url: string) => {
        if (!url) return null;
        let videoId;
        try {
            const urlObj = new URL(url);
            if (urlObj.hostname === 'youtu.be') {
                videoId = urlObj.pathname.slice(1);
            } else if (urlObj.hostname === 'www.youtube.com' || urlObj.hostname === 'youtube.com') {
                videoId = urlObj.searchParams.get('v');
            }
        } catch (e) {
            // Invalid URL, try regex
            const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
            const match = url.match(regex);
            if (match) videoId = match[1];
        }

        return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    };

    switch (block.type) {
      case 'text':
        return (
          <p style={style} className="text-sm w-full">
            {block.content}
          </p>
        );
      case 'link':
        return (
          <a href={block.extraData?.url || '#'} target="_blank" rel="noopener noreferrer" style={style}>
            {block.content || 'Link'}
          </a>
        );
      case 'socialConnect':
        return (
           <a href={block.extraData?.url || '#'} target="_blank" rel="noopener noreferrer" style={style}>
            {`Follow on ${block.extraData?.platform || 'Social Media'}`}
          </a>
        )
      case 'video': {
        const embedUrl = getYouTubeEmbedUrl(block.extraData?.videoUrl);
        return embedUrl ? (
            <div className="w-full aspect-video">
                <p className="font-semibold mb-2">{block.content}</p>
                <iframe
                    width="100%"
                    height="100%"
                    src={embedUrl}
                    title={block.content || "YouTube video player"}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        ) : (
            <p className="text-sm text-red-500">Invalid YouTube URL</p>
        );
      }
      default:
        return null;
    }
  }

  return (
    <div className="lg:sticky top-6">
      <h2 className="font-semibold text-lg mb-4 text-center">Page Preview</h2>
      <div className="bg-gray-200 p-4 rounded-[40px]">
        <div className="relative mx-auto h-[640px] w-[320px] bg-greenish-gray-800 rounded-[32px] border-[10px] border-greenish-gray-800 shadow-2xl">
          {/* Physical buttons */}
          <div className="absolute -left-[13px] top-[100px] h-[30px] w-[3px] rounded-l-lg bg-greenish-gray-800"></div>
          <div className="absolute -left-[13px] top-[140px] h-[60px] w-[3px] rounded-l-lg bg-greenish-gray-800"></div>
          <div className="absolute -right-[13px] top-[120px] h-[60px] w-[3px] rounded-r-lg bg-greenish-gray-800"></div>

          <div className="h-full w-full overflow-hidden rounded-[22px] bg-black">
            <div className="relative h-full w-full bg-white">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-xl z-20"></div>

              {/* Header */}
              <div className="absolute top-0 left-0 right-0 h-14 bg-gray-800 px-4 flex justify-between items-center text-white">
                <p className="font-semibold">Home</p>
                <Search className="h-5 w-5" />
              </div>

              {/* Screen Content */}
              <div className="pt-24 p-4 space-y-4 bg-white min-h-full overflow-y-auto">
                <div className="flex flex-col items-center text-center space-y-3 pt-8">
                  <div className="w-16 h-16 flex items-center justify-center">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-full h-full"
                      fill="#10B981"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="50" cy="30" r="20" />
                      <path d="M 20 85 C 20 60, 80 60, 80 85" />
                    </svg>
                  </div>
                  {loading ? (
                    <Skeleton className="h-7 w-32" />
                  ) : (
                    <p className="font-bold text-lg text-black">
                      @{username}
                    </p>
                  )}
                </div>
                
                <div className="space-y-3 flex flex-col items-center">
                  {loading ? (
                    <>
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-20 w-full" />
                      <Skeleton className="h-10 w-full" />
                    </>
                  ) : (
                    blocks.filter(block => block.isActive).map(block => (
                      <div key={block.id} className="w-full">
                        {renderBlock(block)}
                      </div>
                    ))
                  )}
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
