import { Loader } from '@/components/feedback/Loader';

export default function Loading() {
  return (
    <div className="flex h-screen items-center justify-center">
      <Loader size="lg" text="Loading..." />
    </div>
  );
}
