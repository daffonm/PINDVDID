
'use client';

import { Bell, Search } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export function DashboardHeader() {
  return (
    <header className="flex items-center justify-end px-6 py-4 bg-white border-b">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon">
          <Bell className="h-6 w-6" />
        </Button>
      </div>
    </header>
  );
}
