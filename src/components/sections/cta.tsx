import Link from 'next/link';

export function Cta() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-headline text-4xl font-medium tracking-tight text-foreground md:text-5xl">
          <Link href="/work" className="transition-colors hover:text-accent">
            Discover our engagements
          </Link>
        </h2>
      </div>
    </section>
  );
}
