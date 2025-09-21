
'use client';

import {
  Button
} from '@/components/ui/button';
import {
  Card,
  CardContent
} from '@/components/ui/card';
import {
  Input
} from '@/components/ui/input';
import {
  Textarea
} from '@/components/ui/textarea';
import {
  GripVertical,
  Link as LinkIcon,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Share2,
  Trash2,
  Type,
  User,
  Wand2
} from 'lucide-react';

export default function MyPinPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-6">
        <h1 className="text-3xl font-bold">My Pin</h1>
        
        <Card>
          <CardContent className="p-4 flex items-center gap-2">
            <div className="flex-grow flex items-center gap-2 bg-muted/50 rounded-lg p-2">
               <p className="text-muted-foreground text-sm font-medium pl-2">My Pin:</p>
               <Input
                defaultValue="https://pindvd.com/daffonm"
                className="bg-transparent border-none focus-visible:ring-0 text-sm"
                />
            </div>
            <Button variant="outline" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
              <Wand2 className="mr-2 h-4 w-4" />
              Customize URL
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-lg">Your Pages</h2>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Page
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <div>
            <Button variant="secondary" className="bg-green-100 text-green-700 font-semibold hover:bg-green-200">
              Home
            </Button>
          </div>
        </div>

        <Button className="w-full" variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add new block
        </Button>

        <div className="space-y-4">
          <h2 className="font-semibold text-lg">Block List</h2>
          <Card>
            <CardContent className="p-3 flex items-center gap-3">
              <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
              <div className="p-2 bg-green-100 rounded-md">
                <Type className="h-5 w-5 text-green-600" />
              </div>
              <p className="flex-grow font-semibold">TEXT</p>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </CardContent>
             <div className="px-3 pb-3">
                <Textarea placeholder="Enter your text here..." className="bg-muted/50"/>
            </div>
          </Card>
        </div>
      </div>

      <div className="lg:sticky top-6">
        <h2 className="font-semibold text-lg mb-4 text-center">Page Preview</h2>
        <Card className="w-[320px] mx-auto overflow-hidden">
          <div className="bg-muted h-[80px] p-4">
            <div className="flex justify-between items-center">
                <p className="font-semibold">Home</p>
                <Search className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>
          <CardContent className="p-4 space-y-4">
            <div className="flex flex-col items-center text-center space-y-2">
                <div className="bg-green-500 rounded-full p-3">
                    <User className="h-6 w-6 text-white" />
                </div>
                <p className="font-semibold">@daffonm</p>
            </div>
            <p className="text-sm">jhhh</p>
          </CardContent>
        </Card>
        <div className="mt-8 flex justify-center items-center gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:underline">Terms & Conditions</a>
            <span>•</span>
            <a href="#" className="hover:underline">Privacy</a>
            <span>•</span>
            <a href="#" className="hover:underline">Contact Us</a>
        </div>
      </div>
      <div className="fixed bottom-8 right-8">
        <Button
          size="icon"
          className="rounded-full w-14 h-14 bg-green-500 hover:bg-green-600"
        >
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
  );
}
