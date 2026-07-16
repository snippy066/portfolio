import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';

/** 404. On-brand, calm, with a clear route back. */
export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <span className="font-mono text-sm uppercase tracking-widest text-accent">
        404 — Not found
      </span>
      <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
        This route returned nothing.
      </h1>
      <p className="mt-4 max-w-md text-pretty leading-relaxed text-foreground-secondary">
        The page you’re looking for doesn’t exist or has moved. Let’s get you
        back to something that does.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-background transition-all hover:bg-accent/90 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <ArrowLeft className="h-4 w-4" />
        Back home
      </Link>
    </Container>
  );
}
