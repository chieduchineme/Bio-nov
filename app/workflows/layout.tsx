import React from "react"
import { AppShell } from '@/components/layout/AppShell';

export const metadata = {
  title: 'Workflows - BioProcess Platform',
  description: 'Design and execute bioprocess workflows',
};

export default function WorkflowsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
