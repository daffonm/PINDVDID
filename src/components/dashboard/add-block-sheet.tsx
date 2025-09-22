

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

const socialIntegrations = [
    { name: 'Instagram', description: 'Display your posts and reels', icon: <ImageIcon src="/path/to/instagram-icon.png" alt="" width={24} height={24} /> },
    { name: 'TikTok', description: 'Share your TikToks on your Linktree', icon: <ImageIcon src="/path/to/tiktok-icon.png" alt="" width={24} height={24} /> },
    { name: 'YouTube', description: 'Share YouTube videos on your Linktree', icon: <PlaySquare className="h-6 w-6" /> },
    { name: 'Spotify', description: 'Share your latest or favorite music', icon: <ImageIcon src="/path/to/spotify-icon.png" alt="" width={24} height={24} /> },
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
                     <h3 className="text-lg font-semibold my-4">Social</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {socialIntegrations.map((item) => (
                             <div key={item.name} className="flex items-center p-4 bg-muted/50 rounded-lg hover:bg-muted cursor-pointer transition-colors">
                                <div className="p-2 bg-blue-200/50 rounded-lg text-blue-600 mr-4">
                                    {item.icon}
                                </div>
                                <div>
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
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
              </div>
            </ScrollArea>
          </main>
        </div>
      </SheetContent>
    </Sheet>
  );
}

    

    

    