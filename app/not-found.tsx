import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FileQuestion } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <FileQuestion className="h-16 w-16 text-muted-foreground" />
      <div className="text-center">
        <h2 className="text-2xl font-bold">{'404 - Page Not Found'}</h2>
        <p className="text-muted-foreground">{'The page you are looking for does not exist'}</p>
      </div>
      <Button asChild>
        <Link href="/dashboard">{'Go to Dashboard'}</Link>
      </Button>
    </div>
  );
}
