// pages/index.tsx
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Activity, ArrowRight } from 'lucide-react';
import HomeMain from './HomeMain';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 flex h-12 items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">{'Novasign'}</span>
          </div>
          <nav className="flex items-center gap-4">
            <Button asChild>
              <Link href="/dashboard">
                {'Dashboard'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      <HomeMain />

      <footer className="border-t border-border mx-auto py-8">
        <div className="container text-center text-sm text-muted-foreground">
          {'© 2025 Novasign Platform. Built for biotechnology innovation.'}
        </div>
      </footer>
    </div>
  );
}
