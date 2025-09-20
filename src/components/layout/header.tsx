import Link from 'next/link';

const navItems = [
  { name: 'Services', href: '#' },
  { name: 'Work', href: '#' },
  { name: 'Method', href: '#' },
  { name: 'About', href: '#' },
  { name: 'Learn', href: '#' },
  { name: 'Clients', href: '#' },
  { name: 'Press', href: '#' },
  { name: 'Contact', href: '#' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="mr-4 text-2xl font-bold text-primary">
          RallyPoint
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
    </header>
  );
}
