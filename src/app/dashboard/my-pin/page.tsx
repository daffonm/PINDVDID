
'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, getDocs, type DocumentData, doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  GripVertical,
  MoreHorizontal,
  Plus,
  Settings,
  Share2,
  Type,
  Wand2,
  Bell,
} from 'lucide-react';
import { PhonePreview } from '@/components/dashboard/phone-preview';
import { Skeleton } from '@/components/ui/skeleton';
import { CreatePageDialog } from '@/components/dashboard/create-page-dialog';
import { AddBlockSheet } from '@/components/dashboard/add-block-sheet';

export default function MyPinPage() {
  const [user, setUser] = useState<User | null>(null);
  const [pages, setPages] = useState<DocumentData[]>([]);
  const [selectedPage, setSelectedPage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isCreatePageOpen, setCreatePageOpen] = useState(false);
  const [isAddBlockSheetOpen, setAddBlockSheetOpen] = useState(false);

  const fetchPages = async (currentUser: User) => {
    try {
      const pagesCollection = collection(db, `users/${currentUser.uid}/createdPages`);
      const pagesSnapshot = await getDocs(pagesCollection);
      const pagesList = pagesSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPages(pagesList);
      if (pagesList.length > 0 && !selectedPage) {
        setSelectedPage(pagesList[0].id);
      }
    } catch (error) {
      console.error('Error fetching pages: ', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchPages(currentUser);
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);
  
  const handleAddBlock = async (blockType: string) => {
    if (!user || !selectedPage) return;

    const newBlock = { type: blockType, content: '' };

    try {
      const pageRef = doc(db, `users/${user.uid}/createdPages`, selectedPage);
      await updateDoc(pageRef, {
        blocks: arrayUnion(newBlock)
      });
      
      setPages(prevPages => 
        prevPages.map(p => 
          p.id === selectedPage 
            ? { ...p, blocks: [...(p.blocks || []), newBlock] } 
            : p
        )
      );

      setAddBlockSheetOpen(false);

    } catch (error) {
        console.error("Error adding block: ", error);
    }
  };

  const handlePageCreated = () => {
    if (user) {
        fetchPages(user);
    }
  };

  const currentPage = pages.find((page) => page.id === selectedPage);
  const hasBlocks = currentPage && Array.isArray(currentPage.blocks) && currentPage.blocks.length > 0;

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">My Pin</h1>
            <Button variant="ghost" size="icon">
              <Bell className="h-6 w-6" />
            </Button>
          </div>

          <Card>
            <CardContent className="p-4 flex items-center gap-2">
              <div className="flex-grow flex items-center gap-2 bg-muted/50 rounded-lg p-2">
                <p className="text-muted-foreground text-sm font-medium pl-2">
                  My Pin:
                </p>
                <Input
                  defaultValue="https://pindvd.com/daffonm"
                  className="bg-transparent border-none focus-visible:ring-0 text-sm"
                />
              </div>
              <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
              <Button size="sm">
                <Wand2 className="mr-2 h-4 w-4" />
                Customize URL
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-lg">Your Pages</h2>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setCreatePageOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Page
                </Button>
                <Button variant="ghost" size="icon">
                  <Settings className="h-5 w-5" />
                </Button>
              </div>
            </div>
            <div>
              {loading ? (
                <div className="flex space-x-2">
                  <Skeleton className="h-9 w-24" />
                  <Skeleton className="h-9 w-24" />
                </div>
              ) : pages.length > 0 ? (
                pages.map((page) => (
                  <Button
                    key={page.id}
                    variant={selectedPage === page.id ? 'secondary' : 'ghost'}
                    className="font-semibold"
                    onClick={() => setSelectedPage(page.id)}
                  >
                    {page.name}
                  </Button>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No pages created yet.</p>
              )}
            </div>
          </div>
          
          {hasBlocks && (
            <div className="space-y-4">
              <h2 className="font-semibold text-lg">Block List</h2>
              {currentPage.blocks.map((block: any, index: number) => (
                <Card key={index}>
                  <CardContent className="p-3 flex items-center gap-3">
                    <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                    <div className="p-2 bg-muted rounded-md">
                      <Type className="h-5 w-5 text-primary" />
                    </div>
                    <p className="flex-grow font-semibold">{block.type.toUpperCase()}</p>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-5 w-5" />
                    </Button>
                  </CardContent>
                  {block.type === 'text' && (
                    <div className="px-3 pb-3">
                      <Textarea
                        placeholder="Enter your text here..."
                        className="bg-muted/50"
                        defaultValue={block.content}
                      />
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}

          {pages.length > 0 && (
            <Button className="w-full" variant="outline" onClick={() => setAddBlockSheetOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add new block
            </Button>
          )}

        </div>

        <div>
          <PhonePreview />
          <div className="mt-8 flex justify-center items-center gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:underline">
              Terms & Conditions
            </a>
            <span>•</span>
            <a href="#" className="hover:underline">
              Privacy
            </a>
            <span>•</span>
            <a href="#" className="hover:underline">
              Contact Us
            </a>
          </div>
        </div>
        <div className="fixed bottom-8 right-8">
          <Button size="icon" className="rounded-full w-14 h-14">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-message-circle"
            >
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
          </Button>
        </div>
      </div>
      {user && (
        <CreatePageDialog
          isOpen={isCreatePageOpen}
          setIsOpen={setCreatePageOpen}
          userId={user.uid}
          onPageCreated={handlePageCreated}
        />
      )}
      <AddBlockSheet isOpen={isAddBlockSheetOpen} setIsOpen={setAddBlockSheetOpen} onAddBlock={handleAddBlock} />
    </>
  );
}
