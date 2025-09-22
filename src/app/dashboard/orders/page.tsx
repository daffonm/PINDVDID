
'use client';

import {
  Button
} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Share2,
  Wand2,
  CalendarIcon,
  Download,
  Search,
  FileText,
  Bell
} from 'lucide-react';

export default function OrdersPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Orders</h1>
            <Button variant="ghost" size="icon">
                <Bell className="h-6 w-6" />
            </Button>
        </div>
        
        <Card>
          <CardContent className="p-4 flex items-center gap-2">
            <div className="flex-grow flex items-center gap-2 bg-muted/50 rounded-lg p-2">
               <p className="text-muted-foreground text-sm font-medium pl-2">My PINDVD:</p>
               <Input
                defaultValue="https://pindvd.com/daffonm"
                className="bg-transparent border-none focus-visible:ring-0 text-sm"
                readOnly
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

        <Card>
            <CardHeader>
                <CardTitle>Product Orders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                    <div className="flex-grow flex items-center border rounded-md">
                        <CalendarIcon className="h-5 w-5 mx-3 text-muted-foreground" />
                        <Input placeholder="Select Date" className="border-0 focus-visible:ring-0" />
                    </div>
                    <Button>
                        <Download className="h-5 w-5" />
                    </Button>
                </div>
                
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="All Transaction" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Transaction</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                </Select>

                <div className="flex items-center border rounded-md">
                    <Select defaultValue="product-title">
                        <SelectTrigger className="w-40 border-0 focus:ring-0">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="product-title">Product Title</SelectItem>
                            <SelectItem value="customer-name">Customer Name</SelectItem>
                            <SelectItem value="order-id">Order ID</SelectItem>
                        </SelectContent>
                    </Select>
                    <div className="relative flex-grow">
                        <Input placeholder="Select date range and keyword type for search." className="border-0 focus-visible:ring-0 pr-10" />
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    </div>
                </div>
                
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="select-all" />
                        <label htmlFor='select-all' className="text-sm">
                            (0) Selected
                        </label>
                        <span className="text-sm text-red-500 font-medium">Displaying: Lifetime Data</span>
                    </div>
                    <Button variant="outline">Actions</Button>
                </div>

            </CardContent>
        </Card>

      </div>

      <div className="lg:sticky top-6 space-y-6">
        <h2 className="font-semibold text-lg">Order Details</h2>
        <Card className="flex flex-col items-center justify-center text-center p-8 h-96 bg-muted/30 border-dashed">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
                <FileText className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm max-w-xs">
                Your transaction detail will appear here. Click Detail button on the left side.
            </p>
        </Card>
      </div>
    </div>
  );
}
