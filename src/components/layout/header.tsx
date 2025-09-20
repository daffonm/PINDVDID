import Link from 'next/link';
import { Button } from '@/components/ui/button';

const navItems = [
  { name: 'Explore', href: '/explore' },
  { name: 'Service', href: '/service' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-8">
          <Link href="/" className="text-2xl font-bold text-primary">
            PINDVD
          </Link>
          <nav className="hidden md:flex">
            <ul className="flex items-center space-x-6">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/authentication">
            <Button variant="ghost">Log In</Button>
          </Link>
          <Link href="/authentication">
            <Button>Sign Up</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
