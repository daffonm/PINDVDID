

'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Lightbulb,
  Store,
  Heart,
  PlaySquare,
  User,
  Calendar,
  Type,
  Ellipsis,
  Search,
  Grid3x3,
  Link as LinkIcon,
  Tag,
  MessageSquare,
  ChevronRight,
  Icon,
  Image as ImageIcon,
  MousePointerClick,
  Heading,
} from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '../ui/skeleton';
import * as Subclasses from '@/lib/models/subclass';

interface AddBlockSheetProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onAddBlock: (blockType: string) => void;
  mostUsedBlocks: string[];
}

interface BlockCategory {
    id: string;
    name: string;
    icon: React.ReactNode;
}

const iconMap: Record<string, React.ReactNode> = {
    Suggested: <Lightbulb className="h-5 w-5" />,
    Basic: <Grid3x3 className="h-5 w-5" />,
    Commerce: <Store className="h-5 w-5" />,
    Social: <Heart className="h-5 w-5" />,
    Media: <PlaySquare className="h-5 w-5" />,
    Contact: <User className="h-5 w-5" />,
    Events: <Calendar className="h-5 w-5" />,
    Text: <Type className="h-5 w-5" />,
    'View all': <Ellipsis className="h-5 w-5" />,
};

const blockDisplayMap: Record<string, { icon: React.ReactNode, name: string, description: string }> = {
    'TextBlock': { icon: <Type className="h-6 w-6" />, name: 'Text', description: 'Add headlines and descriptions' },
    'HeadingBlock': { icon: <Heading className="h-6 w-6" />, name: 'Heading', description: 'Add a section heading' },
    'LinkBlock': { icon: <LinkIcon className="h-6 w-6" />, name: 'Link', description: 'Add a link shortcut' },
    'ImageBlock': { icon: <ImageIcon className="h-6 w-6" />, name: 'Image', description: 'Add images' },
};
  
const availableBlocks = Object.keys(Subclasses)
    .filter(key => key.endsWith('Block'))
    .map(key => {
        const blockInfo = blockDisplayMap[key];
        const instance = new (Subclasses as any)[key]({});
        return {
            name: blockInfo?.name || key.replace('Block', ''),
            icon: blockInfo?.icon || <Grid3x3 className="h-6 w-6" />,
            type: instance.type,
            category: instance.category,
            description: blockInfo?.description || 'A standard block',
        };
});

const socialIntegrations = [
  { name: 'Instagram', description: 'Display your posts and reels', logoUrl: '/instagram-logo.svg' },
  { name: 'TikTok', description: 'Share your TikToks on your Linktree', logoUrl: '/tiktok-logo.svg' },
  { name: 'YouTube', description: 'Share YouTube videos on your Linktree', logoUrl: '/youtube-logo.svg' },
  { name: 'Spotify', description: 'Share your latest or favorite music', logoUrl: '/spotify-logo.svg' },
];

export function AddBlockSheet({ isOpen, setIsOpen, onAddBlock, mostUsedBlocks = [] }: AddBlockSheetProps) {
  const [activeTab, setActiveTab] = useState('Suggested');
  const [categories, setCategories] = useState<BlockCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
        try {
            const categoriesCollection = collection(db, 'classes', 'BC001', 'categories');
            const q = query(categoriesCollection, orderBy('__name__'));
            const categoriesSnapshot = await getDocs(q);
            const categoriesList = categoriesSnapshot.docs.map(doc => ({
                id: doc.id,
                name: doc.data().name as string,
                icon: iconMap[doc.data().name as string] || <Grid3x3 className="h-5 w-5" />,
            }));

            // Sort to ensure "001" is at the top
            categoriesList.sort((a, b) => {
                if (a.id === '001') return -1;
                if (b.id === '001') return 1;
                return a.id.localeCompare(b.id);
            });
            
            setCategories(categoriesList);

            if (categoriesList.length > 0) {
                setActiveTab(categoriesList[0].name);
            }
        } catch (error) {
            console.error("Error fetching block categories: ", error);
        } finally {
            setLoading(false);
        }
    };

    if (isOpen) {
        fetchCategories();
    }
  }, [isOpen]);
  
  const blocksForTab = activeTab === 'Suggested' || activeTab === 'View all' 
    ? availableBlocks 
    : availableBlocks.filter(block => block.category.toLowerCase() === activeTab.toLowerCase());

  const mostUsedBlockDetails = mostUsedBlocks.map(type => 
    availableBlocks.find(b => b.type === type)
  ).filter(Boolean) as (typeof availableBlocks[0])[];

  const showMostUsed = activeTab === 'Suggested' && mostUsedBlockDetails.length > 0;

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl p-0">
        <SheetHeader className="p-6 border-b">
          <SheetTitle>Add</SheetTitle>
        </SheetHeader>
        <div className="relative p-6">
          <Search className="absolute left-10 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Paste or search a link"
            className="pl-10 h-12 text-base"
          />
        </div>

        <div className="flex h-[calc(100%-150px)]">
          <aside className="w-1/3 border-r pr-2">
            <ScrollArea className="h-full">
              <nav className="p-4 space-y-1">
                {loading ? (
                    <div className="space-y-2">
                        {[...Array(8)].map((_, i) => (
                           <div key={i} className="flex items-center space-x-3 p-2">
                                <Skeleton className="h-5 w-5 rounded" />
                                <Skeleton className="h-4 w-24" />
                           </div>
                        ))}
                    </div>
                ) : (
                    categories.map((item) => (
                    <Button
                        key={item.id}
                        variant="ghost"
                        className={cn(
                        "w-full justify-start text-base",
                        activeTab === item.name && "bg-muted font-semibold"
                        )}
                        onClick={() => setActiveTab(item.name)}
                    >
                        {item.icon}
                        <span className="ml-3">{item.name}</span>
                    </Button>
                    ))
                )}
              </nav>
            </ScrollArea>
          </aside>

          <main className="w-2/3">
            <ScrollArea className="h-full">
              <div className="p-6 space-y-8">
                 {showMostUsed && (
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Most Used</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {mostUsedBlockDetails.map((block) => (
                                <div
                                    key={`most-used-${block.type}`}
                                    className="flex items-center p-4 bg-muted/50 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                                    onClick={() => onAddBlock(block.type)}
                                >
                                    <div className="p-2 bg-green-200/50 rounded-lg text-green-600 mr-4">
                                        {block.icon}
                                    </div>
                                    <div>
                                        <p className="font-semibold">{block.name}</p>
                                        <p className="text-sm text-muted-foreground">{block.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                 )}

                {activeTab === 'Suggested' && (
                  <div>
                    <h3 className="text-lg font-semibold my-4">Suggested</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {availableBlocks.filter(b => b.category === 'Basic').map((block) => (
                            <div
                                key={`suggested-${block.type}`}
                                className="flex items-center p-4 bg-muted/50 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                                onClick={() => onAddBlock(block.type)}
                            >
                                <div className="p-2 bg-green-200/50 rounded-lg text-green-600 mr-4">
                                    {block.icon}
                                </div>
                                <div>
                                    <p className="font-semibold">{block.name}</p>
                                    <p className="text-sm text-muted-foreground">{block.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                  </div>
                )}
                
                {activeTab !== 'Suggested' && (
                    <div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {blocksForTab.map((block) => (
                                <div
                                    key={block.type}
                                    className="flex items-center p-4 bg-muted/50 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                                    onClick={() => onAddBlock(block.type)}
                                >
                                    <div className="p-2 bg-green-200/50 rounded-lg text-green-600 mr-4">
                                        {block.icon}
                                    </div>
                                    <div>
                                        <p className="font-semibold">{block.name}</p>
                                        <p className="text-sm text-muted-foreground">{block.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                 )}

                {activeTab === 'Suggested' && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4 mt-8">Social Integrations</h3>
                    <div className="space-y-2">
                      {socialIntegrations.map((item) => (
                         <div key={item.name} className="flex items-center p-3 hover:bg-muted rounded-lg cursor-pointer">
                         <div className="relative w-10 h-10 mr-4">
                             {/* Placeholder for real logos */}
                             {item.name === 'Instagram' && <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400 via-red-500 to-purple-600"></div>}
                             {item.name === 'TikTok' && <div className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center"><svg fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="24px" height="24px"><path d="M41,4H9C6.24,4,4,6.24,4,9v32c0,2.76,2.24,5,5,5h32c2.76,0,5-2.24,5-5V9C46,6.24,43.76,4,41,4z M29.99,23.52c-0.13,0.02-0.26,0.03-0.39,0.03c-3.2,0-5.8-2.6-5.8-5.8s2.6-5.8,5.8-5.8c0.05,0,0.1,0,0.14,0.01V18.1c0.88-1.55,2.6-2.58,4.55-2.58c0.15,0,0.29,0.01,0.44,0.02v4.54c-0.16-0.02-0.32-0.03-0.48-0.03c-1.6,0-2.91,1.31-2.91,2.91c0,0.03,0,0.05,0,0.08l-0.02,0.01v9.42c-2.3,2.44-5.85,3.61-9.74,3.18V23.52z M22.25,32.74c0.13-3.95,2.16-7.53,5.08-9.98v-3.7c-0.93-0.2-1.9-0.29-2.88-0.29c-5.89,0-10.68,4.79-10.68,10.68c0,5.89,4.79,10.68,10.68,10.68c0.98,0,1.95-0.13,2.88-0.39v-3.7C24.32,39.95,22.36,36.56,22.25,32.74z"/></svg></div>}
                             {item.name === 'YouTube' && <div className="w-10 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center"><svg fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px"><path d="M43.2,33.9c-0.4,2.1-2.1,3.7-4.2,4c-3.3,0.5-8.8,1.1-15,1.1c-6.1,0-11.6-0.6-15-1.1c-2.1-0.3-3.8-1.9-4.2-4C4.4,31.6,4,28.2,4,24c0-4.2,0.4-7.6,0.8-9.9c0.4-2.1,2.1-3.7,4.2-4C12.3,9.6,17.8,9,24,9c6.2,0,11.6,0.6,15,1.1c2.1,0.3,3.8,1.9,4.2,4c0.4,2.3,0.8,5.7,0.8,9.9C44,28.2,43.6,31.6,43.2,33.9z M20,29.5l10-5.5L20,18.5V29.5z"/></svg></div>}
                             {item.name === 'Spotify' && <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center"><svg fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px"><path d="M24,4C12.95,4,4,12.95,4,24s8.95,20,20,20s20-8.95,20-20S35.05,4,24,4z M33.12,32.88c-0.4,0.64-1.28,0.84-1.92,0.43c-4.31-2.62-9.74-3.23-16.15-1.76c-0.71,0.16-1.42-0.27-1.58-0.98c-0.16-0.71,0.27-1.42,0.98-1.58c7.02-1.58,13.01-0.9,17.83,2.14C32.93,31.56,33.14,32.44,33.12,32.88z M35.8,26.9c-0.48,0.76-1.5,1.01-2.26,0.53C28.8,24.3,16.8,23.3,10.02,25.21c-0.84,0.23-1.69-0.27-1.92-1.1c-0.23-0.84,0.27-1.69,1.1-1.92c7.68-2.11,20.62-1.01,26.6,2.14C36.46,24.81,36.71,25.86,35.8,26.9z M35.95,20.47c-5.83-3.46-15.35-3.79-25.07-2.07c-0.97,0.17-1.94-0.4-2.12-1.37c-0.17-0.97,0.4-1.94,1.37-2.12c10.43-1.85,20.9,0.35,27.7,4.28c0.88,0.52,1.17,1.67,0.65,2.55C38.05,22.61,36.9,22.89,35.95,20.47z"/></svg></div>}

                         </div>
                         <div className="flex-grow">
                           <p className="font-semibold">{item.name}</p>
                           <p className="text-sm text-muted-foreground">{item.description}</p>
                         </div>
                         <ChevronRight className="h-5 w-5 text-muted-foreground" />
                       </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </main>
        </div>
      </SheetContent>
    </Sheet>
  );
}
