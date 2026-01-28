'use client';

import Link from 'next/link';
import { useWorkflows } from '@/features/workflows/hooks/useWorkflow';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, GitBranch } from 'lucide-react';
import { Loader } from '@/components/feedback/Loader';
import { EmptyState } from '@/components/feedback/EmptyState';
import { formatDateTime } from '@/utils/formatters';
import { COLORS } from '@/utils/constants';
import { mockWorkflows } from '@/lib/mock-data';

export default function WorkflowsPage() {
  // Using mock data for now
  const workflows = mockWorkflows;
  const isLoading = false;

  if (isLoading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader size="lg" text="Loading workflows..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{'Workflows'}</h1>
          <p className="text-muted-foreground">
            {'Design and execute bioprocess workflows'}
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          {'New Workflow'}
        </Button>
      </div>

      {workflows.length === 0 ? (
        <EmptyState
          title="No workflows yet"
          description="Create your first workflow to get started with process automation"
          action={{
            label: 'Create Workflow',
            onClick: () => {},
          }}
          icon={<GitBranch className="h-16 w-16 text-muted-foreground" />}
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {workflows.map((workflow) => (
            <Link key={workflow.id} href={`/workflows/${workflow.id}`}>
              <Card className="h-full transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <GitBranch className="h-5 w-5 text-primary" />
                    </div>
                    <Badge
                      variant="outline"
                      style={{
                        borderColor: COLORS.STATUS[workflow.status],
                        color: COLORS.STATUS[workflow.status],
                      }}
                    >
                      {workflow.status}
                    </Badge>
                  </div>
                  <CardTitle className="mt-4">{workflow.name}</CardTitle>
                  <CardDescription>{workflow.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {workflow.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-4 text-xs text-muted-foreground">
                    {'Updated: '}{formatDateTime(workflow.updatedAt)}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
