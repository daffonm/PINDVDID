
'use client';

import React from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ChevronRight,
  Share,
  Plus,
  Book,
  Film,
  Globe,
  Bell,
  Eye,
  Send,
  Calendar as CalendarIcon,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Dot,
} from 'recharts';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const chartData = [
  { date: '31 Aug', views: 0, clicks: 0 },
  { date: '1 Sep', views: 0, clicks: 0 },
  { date: '2 Sep', views: 0, clicks: 0 },
  { date: '3 Sep', views: 0, clicks: 0 },
  { date: '4 Sep', views: 0, clicks: 0 },
  { date: '5 Sep', views: 0, clicks: 0 },
  { date: '6 Sep', views: 0, clicks: 0 },
  { date: '7 Sep', views: 0, clicks: 0 },
  { date: '8 Sep', views: 0, clicks: 0 },
  { date: '9 Sep', views: 0, clicks: 0 },
  { date: '10 Sep', views: 0, clicks: 0 },
  { date: '11 Sep', views: 0, clicks: 0 },
  { date: '12 Sep', views: 0, clicks: 0 },
  { date: '13 Sep', views: 0, clicks: 0 },
  { date: '14 Sep', views: 0, clicks: 0 },
  { date: '15 Sep', views: 0, clicks: 0 },
  { date: '16 Sep', views: 0, clicks: 0 },
  { date: '17 Sep', views: 0, clicks: 0 },
  { date: '18 Sep', views: 0, clicks: 0 },
  { date: '19 Sep', views: 0, clicks: 0 },
  { date: '20 Sep', views: 0, clicks: 0 },
  { date: '21 Sep', views: 0, clicks: 0 },
];

const CustomDot = (props: any) => {
  const { cx, cy, stroke, payload, value } = props;
  if (value > 0) {
    return (
      <Dot cx={cx} cy={cy} r={4} fill={stroke} stroke={stroke} strokeWidth={2} />
    );
  }
  return null;
};

export default function DashboardPage() {
  const userImage = PlaceHolderImages.find((img) => img.id === 'creator-daffon');

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Home</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Account</CardTitle>
              <Button variant="ghost" size="sm">
                Upgrade to PRO <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent className="flex items-center space-x-4">
              {userImage && (
                <Image
                  src={userImage.imageUrl}
                  alt={userImage.description}
                  width={64}
                  height={64}
                  className="rounded-full"
                  data-ai-hint={userImage.imageHint}
                />
              )}
              <div>
                <p className="font-semibold">Daffon</p>
                <p className="text-sm text-muted-foreground">
                  https://lynk.id/daffonm
                </p>
              </div>
              <Button variant="outline" size="sm" className="ml-auto">
                <Share className="h-4 w-4 mr-2" /> Share
              </Button>
            </CardContent>
            <CardContent>
              <p className="text-sm font-medium mb-2">Start creating now!</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-2" /> Add Link
                </Button>
                <Button variant="outline" size="sm">
                  <Globe className="h-4 w-4 mr-2" /> Digital Product
                </Button>
                <Button variant="outline" size="sm">
                  <Book className="h-4 w-4 mr-2" /> Blog Content
                </Button>
                <Button variant="outline" size="sm">
                  <Film className="h-4 w-4 mr-2" /> Course Video
                </Button>
                <Button variant="outline" size="sm">
                  <Globe className="h-4 w-4 mr-2" /> Media Kit
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Total Views & Clicks</CardTitle>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-yellow-400"></div>
                    <span className="text-sm">Views</span>
                    <span className="font-bold">0</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-teal-400"></div>
                    <span className="text-sm">Clicks</span>
                    <span className="font-bold">0</span>
                  </div>
                </div>
                <Button variant="outline">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Select Date..
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis
                    domain={[0, 1]}
                    tick={{ fontSize: 12 }}
                    ticks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]}
                  />
                  <Tooltip />
                  <Bar dataKey="views" fill="#FBBF24" barSize={5} />
                  <Bar dataKey="clicks" fill="#2DD4BF" barSize={5} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-teal-400 to-green-500 text-white">
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>Earnings</span> <Eye className="h-5 w-5" />
              </CardTitle>
              <p className="text-2xl font-bold">IDR —.—,—</p>
              <p className="text-xs">Payout Setting Page</p>
            </CardHeader>
            <CardContent>
              <div className="bg-white/30 p-3 rounded-lg flex justify-between items-center">
                <div>
                  <p className="font-bold">PayMe link</p>
                  <p className="text-xs">Verify your account to activate</p>
                </div>
                <Button variant="ghost" size="icon" className="text-white">
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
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
