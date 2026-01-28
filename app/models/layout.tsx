import React from "react"
import { AppShell } from '@/components/layout/AppShell';

export const metadata = {
  title: 'Models - BioProcess Platform',
  description: 'Hybrid modeling for bioprocess optimization',
};

export default function ModelsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
