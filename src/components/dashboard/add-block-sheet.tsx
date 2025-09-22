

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
  Image as ImageIcon,
  BookOpen,
  ShoppingBag,
  GraduationCap,
  Gift,
  Contact,
  Box,
  Ticket,
} from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '../ui/skeleton';
import * as Subclasses from '@/lib/models/subclass';
import { Badge } from '../ui/badge';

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
    Monetization: <Store className="h-5 w-5" />,
    Social: <Heart className="h-5 w-5" />,
    Media: <PlaySquare className="h-5 w-5" />,
    Contact: <User className="h-5 w-5" />,
    Events: <Calendar className="h-5 w-5" />,
    Text: <Type className="h-5 w-5" />,
    'View all': <Ellipsis className="h-5 w-5" />,
};

const blockDisplayMap: Record<string, { icon: React.ReactNode, name: string, description: string }> = {
    'TextBlock': { icon: <Type className="h-6 w-6" />, name: 'Text', description: 'Add headlines and descriptions' },
    'LinkBlock': { icon: <LinkIcon className="h-6 w-6" />, name: 'Link', description: 'Add a link shortcut' },
    'ImageBlock': { icon: <ImageIcon className="h-6 w-6" />, name: 'Image', description: 'Add images' },
    'SocialConnectBlock': { icon: <Heart className="h-6 w-6" />, name: 'Social Connect', description: 'Link to your social profiles' },
    'VideoBlock': { icon: <PlaySquare className="h-6 w-6" />, name: 'Video', description: 'Embed a video' },
};
  
const availableBlocks = Object.keys(Subclasses)
    .filter(key => key.endsWith('Block') && blockDisplayMap[key])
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

const suggestedSocialBlocks = [
    { type: 'instagram', name: 'Instagram', description: 'Display your posts and reels', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" width={24} height={24} /> },
    { type: 'tiktok', name: 'TikTok', description: 'Share your TikToks on your Linktree', icon: <Image src="https://upload.wikimedia.org/wikipedia/en/a/a9/TikTok_logo.svg" alt="TikTok" width={24} height={24} /> },
    { type: 'youtube', name: 'YouTube', description: 'Share YouTube videos on your Linktree', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" alt="YouTube" width={24} height={24} /> },
    { type: 'spotify', name: 'Spotify', description: 'Share your latest or favorite music', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg" alt="Spotify" width={24} height={24} /> },
];

const monetizationBlocks = [
    { type: 'digitalProduct', name: 'Digital Product', description: 'Sell digital products', icon: <ShoppingBag className="h-6 w-6" /> },
    { type: 'blog', name: 'Blog', description: 'Create paywall or free story contents', icon: <BookOpen className="h-6 w-6" />, new: true },
    { type: 'appointment', name: 'Appointment', description: 'Create paid calendar booking', icon: <Calendar className="h-6 w-6" /> },
    { type: 'courseVideo', name: 'Course Video', description: 'Share your skills and knowledge', icon: <GraduationCap className="h-6 w-6" /> },
    { type: 'event', name: 'Event', description: 'Create events for your fans', icon: <Ticket className="h-6 w-6" /> },
    { type: 'supports', name: 'Supports', description: 'Accept gift from your followers', icon: <Gift className="h-6 w-6" /> },
    { type: 'affiliateProducts', name: 'Affiliate Products', description: 'Get commission from selling products', icon: <Store className="h-6 w-6" /> },
    { type: 'emailAndPhone', name: 'Email & Phone Number', description: 'Collect followers contact', icon: <Contact className="h-6 w-6" /> },
    { type: 'physicalProduct', name: 'Physical Product', description: 'Sell physical products', icon: <Box className="h-6 w-6" /> },
];

export function AddBlockSheet({ isOpen, setIsOpen, onAddBlock, mostUsedBlocks = [] }: AddBlockSheetProps) {
  const [activeTab, setActiveTab] = useState('Suggested');
  const [categories, setCategories] = useState<BlockCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
        setLoading(true);
        try {
            const categoriesCollection = collection(db, 'classes', 'BC001', 'categories');
            const q = query(categoriesCollection, orderBy('__name__'));
            const categoriesSnapshot = await getDocs(q);
            const categoriesList = categoriesSnapshot.docs.map(doc => ({
                id: doc.id,
                name: doc.data().name as string,
                icon: iconMap[doc.data().name as string] || <Grid3x3 className="h-5 w-5" />,
            }));

            categoriesList.sort((a, b) => {
                if (a.name === 'Suggested') return -1;
                if (b.name === 'Suggested') return 1;
                return a.id.localeCompare(b.id);
            });
            
            setCategories(categoriesList);
            setActiveTab('Suggested');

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
  
  const blocksForTab = (activeTab === 'Suggested' || activeTab === 'View all'
    ? availableBlocks
    : availableBlocks
        .filter(block => block.category.toLowerCase() === activeTab.toLowerCase())
    ).sort((a, b) => a.name.localeCompare(b.name));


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
                 {activeTab === 'Suggested' ? (
                    <>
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
                        <div>
                            <h3 className="text-lg font-semibold my-4">Suggested</h3>
                            <div className="space-y-2">
                                {suggestedSocialBlocks.map((block) => (
                                    <div
                                        key={`suggested-${block.type}`}
                                        className="flex items-center p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                                        onClick={() => onAddBlock(block.type)}
                                    >
                                        <div className="p-2 rounded-lg mr-4 flex items-center justify-center h-10 w-10">
                                            {block.icon}
                                        </div>
                                        <div className="flex-grow">
                                            <p className="font-semibold">{block.name}</p>
                                            <p className="text-sm text-muted-foreground">{block.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                 ) : activeTab === 'Monetization' ? (
                    <div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {monetizationBlocks.map((block) => (
                            <div
                                key={block.type}
                                className="flex items-center p-4 bg-muted/50 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                                onClick={() => onAddBlock(block.type)}
                            >
                                <div className="p-2 bg-orange-200/50 rounded-lg text-orange-600 mr-4">
                                    {block.icon}
                                </div>
                                <div>
                                    <div className="flex items-center">
                                      <p className="font-semibold">{block.name}</p>
                                      {block.new && <Badge variant="secondary" className="ml-2 bg-green-200 text-green-800">NEW</Badge>}
                                    </div>
                                    <p className="text-sm text-muted-foreground">{block.description}</p>
                                </div>
                            </div>
                        ))}
                        </div>
                    </div>
                 ) : (
                    <div>
                         <div className="grid grid-cols-1 md:grid-cols-2 md:grid-flow-col gap-4">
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
              </div>
            </ScrollArea>
          </main>
        </div>
      </SheetContent>
    </Sheet>
  );
}
