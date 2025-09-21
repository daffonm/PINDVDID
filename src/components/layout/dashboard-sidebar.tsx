
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Link as LinkIcon,
  Palette,
  BarChart2,
  ListOrdered,
  ShoppingBag,
  BookOpen,
  Settings,
  Users,
  Mail,
  MessageSquare,
  Repeat,
  Ticket,
  LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const menuItems = [
  { name: 'Home', href: '/dashboard', icon: Home, active: true },
  { name: 'My Lynk', href: '#', icon: LinkIcon },
  { name: 'Appearance', href: '#', icon: Palette },
  { name: 'Statistics', href: '#', icon: BarChart2 },
  { name: 'Orders', href: '#', icon: ListOrdered, badge: 0 },
  { name: 'My Purchase', href: '#', icon: ShoppingBag, badge: 0 },
  { name: 'Tutorials', href: '#', icon: BookOpen },
  { name: 'Settings', href: '#', icon: Settings },
];

const marketingTools = [
  { name: 'Affiliates', href: '#', icon: Users },
  { name: 'E-Mail Marketing', href: '#', icon: Mail },
  { name: 'WhatsApp Blast', href: '#', icon: MessageSquare },
  { name: 'Automate Workflow', href: '#', icon: Repeat, beta: true },
  { name: 'Vouchers', href: '#', icon: Ticket },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-green-50/50 text-foreground p-4 flex flex-col">
      <div className="text-3xl font-bold mb-8 text-primary">PINDVD</div>
      <nav className="flex-1 space-y-2">
        <p className="text-xs text-muted-foreground px-4 mb-2">MENU</p>
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              'flex items-center px-4 py-2 rounded-lg text-sm font-medium',
              pathname === item.href
                ? 'bg-white text-foreground shadow-sm'
                : 'hover:bg-green-100'
            )}
          >
            <item.icon className="h-5 w-5 mr-3" />
            <span className="flex-1">{item.name}</span>
            {item.badge !== undefined && (
              <Badge variant="destructive" className="h-5 w-5 flex items-center justify-center p-0">{item.badge}</Badge>
            )}
          </Link>
        ))}
        <p className="text-xs text-muted-foreground px-4 mt-6 mb-2">
          MARKETING TOOLS
        </p>
        {marketingTools.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              'flex items-center px-4 py-2 rounded-lg text-sm font-medium',
              pathname === item.href ? 'bg-white text-foreground' : 'hover:bg-green-100'
            )}
          >
            <item.icon className="h-5 w-5 mr-3" />
            <span className='flex-1'>{item.name}</span>
            {item.beta && <Badge variant="secondary">Beta</Badge>}
          </Link>
        ))}
      </nav>
      <div>
        <Button variant="ghost" className="w-full justify-start">
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </Button>
      </div>
    </aside>
  );
}
