
'use client';

import { Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { DocumentData } from 'firebase/firestore';
import { Button } from '../ui/button';

interface PhonePreviewProps {
    username?: string | null;
    blocks?: DocumentData[];
    loading?: boolean;
}

export function PhonePreview({ username = 'user', blocks = [], loading = false }: PhonePreviewProps) {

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
                        {block.type === 'text' && (
                          <p className="text-sm text-center text-gray-600">
                            {block.content}
                          </p>
                        )}
                        {block.type === 'button' && (
                           <a href={block.extraData?.actionUrl || '#'} target="_blank" rel="noopener noreferrer">
                             <Button className="w-full">
                              {block.extraData?.buttonLabel || 'Button'}
                             </Button>
                           </a>
                        )}
                        {block.type === 'link' && (
                           <a href={block.extraData?.url || '#'} target="_blank" rel="noopener noreferrer" className="block w-full p-2 text-center text-black underline">
                              {block.content || 'Link'}
                           </a>
                        )}
                        {/* Other block types will be rendered here */}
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

    
