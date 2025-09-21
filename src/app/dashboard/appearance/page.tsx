
'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import {
  Share2,
  Wand2,
  Image as ImageIcon,
  User,
  Lock,
  Upload,
  Smile,
  Search,
} from 'lucide-react';

export default function AppearancePage() {
  const socialLinks = [
    'Telegram',
    'Website',
    'Email',
    'Discord',
    'Tiktok',
    'Instagram',
    'Youtube',
    'Twitch',
    'Linkedin',
    'Twitter',
    'Facebook',
    'Behance',
    'Dribbble',
    'Whatsapp',
    'Spotify',
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-8">
        <h1 className="text-3xl font-bold">Appearance</h1>
        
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
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-lg">Layout</h3>
            <Badge variant="secondary">PRO</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            This change will affect your product detail page as well
          </p>

          <RadioGroup defaultValue="classic" className="grid grid-cols-3 gap-4">
            <div>
              <RadioGroupItem value="classic" id="classic" className="peer sr-only" />
              <Label
                htmlFor="classic"
                className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
              >
                <div className="w-24 h-32 rounded-lg bg-muted flex flex-col items-center justify-between p-2">
                    <div className="w-full h-10 bg-muted-foreground/20 rounded-sm flex items-center justify-center">
                        <ImageIcon className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <div className="w-8 h-8 rounded-full bg-muted-foreground/20 flex items-center justify-center">
                            <User className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <p className="text-xs text-muted-foreground">@username</p>
                    </div>
                </div>
                <span className="mt-2 font-semibold">Classic</span>
              </Label>
            </div>
            <div>
              <RadioGroupItem value="modern" id="modern" className="peer sr-only" />
              <Label
                htmlFor="modern"
                className="relative flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 cursor-not-allowed opacity-50"
              >
                <Lock className="absolute top-2 right-2 h-4 w-4 text-muted-foreground" />
                <div className="w-24 h-32 rounded-lg bg-muted flex flex-col items-center justify-center p-2 text-center">
                   <div className="text-xs text-primary font-semibold p-2 bg-primary/10 rounded-md">Upgrade to PRO</div>
                </div>
                <span className="mt-2 font-semibold">Modern (without bar)</span>
              </Label>
            </div>
            <div>
              <RadioGroupItem value="clean" id="clean" className="peer sr-only" />
              <Label
                htmlFor="clean"
                className="relative flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 cursor-not-allowed opacity-50"
              >
                 <Lock className="absolute top-2 right-2 h-4 w-4 text-muted-foreground" />
                 <div className="w-24 h-32 rounded-lg bg-muted flex flex-col items-center justify-center p-2 text-center">
                   <div className="text-xs text-primary font-semibold p-2 bg-primary/10 rounded-md">Upgrade to PRO</div>
                </div>
                <span className="mt-2 font-semibold">Clean (no profile picture)</span>
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
                <h3 className="font-medium">Banner</h3>
                <Card className="aspect-[1200/628] w-full flex flex-col items-center justify-center bg-muted/50 border-dashed relative">
                    <ImageIcon className="h-10 w-10 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mt-2">Optimize banner size 1200 x 628 px</p>
                    <Button size="icon" className="absolute bottom-4 right-4 rounded-full">
                        <Upload className="h-4 w-4"/>
                    </Button>
                </Card>
            </div>
            <div className="space-y-2">
                <h3 className="font-medium">Profile Image</h3>
                <div className="flex justify-center items-center">
                    <div className="relative">
                        <div className="w-32 h-32 rounded-full bg-muted/50 flex items-center justify-center border-dashed border-2">
                            <User className="h-16 w-16 text-muted-foreground" />
                        </div>
                        <Button size="icon" className="absolute bottom-1 right-1 rounded-full">
                            <Upload className="h-4 w-4"/>
                        </Button>
                    </div>
                </div>
            </div>
        </div>

        <div className="space-y-2">
            <h3 className="font-medium">About</h3>
            <div className="relative">
                <Textarea placeholder="I'm a Content Creator" className="pr-10"/>
                <Button variant="ghost" size="icon" className="absolute bottom-2 right-2 h-8 w-8">
                    <Smile className="h-5 w-5 text-muted-foreground" />
                </Button>
            </div>
        </div>

        <div className="space-y-2">
            <h3 className="font-medium">Color</h3>
            <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-md border flex items-center justify-center" style={{backgroundColor: '#0a0a0a'}}>
                </div>
                <Input value="#0a0a0a" className="w-40" readOnly/>
            </div>
        </div>
        
        <div className="space-y-2">
            <h3 className="font-medium">Social Links</h3>
            <div className="flex flex-wrap gap-2">
                {socialLinks.map(link => (
                    <Button key={link} variant="outline" className="rounded-full">
                        {link}
                    </Button>
                ))}
            </div>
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
              <div className="bg-primary rounded-full p-3">
                <User className="h-6 w-6 text-primary-foreground" />
              </div>
              <p className="font-semibold">@daffonm</p>
            </div>
            <p className="text-sm">jhhh</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
