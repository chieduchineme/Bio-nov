import React from "react"
import { AppShell } from '@/components/layout/AppShell';

export const metadata = {
  title: 'Experiments - BioProcess Platform',
  description: 'Design and analyze bioprocess experiments',
};

export default function ExperimentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
