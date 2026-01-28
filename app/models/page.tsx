'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';
import { formatDateTime, formatNumber } from '@/utils/formatters';
import { COLORS } from '@/utils/constants';
import { mockModels } from '@/lib/mock-data';
import { Flag as Flask } from 'lucide-react';

export default function ModelsPage() {
  const models = mockModels;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{'Models'}</h1>
          <p className="text-muted-foreground">
            {'Hybrid modeling for bioprocess prediction and optimization'}
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          {'New Model'}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {models.map((model) => (
          <Link key={model.id} href={`/models/${model.id}`}>
            <Card className="h-full transition-all hover:shadow-lg">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Flask className="h-5 w-5 text-primary" />
                  </div>
                  <Badge
                    variant="outline"
                    style={{
                      borderColor: COLORS.STATUS[model.status],
                      color: COLORS.STATUS[model.status],
                    }}
                  >
                    {model.status}
                  </Badge>
                </div>
                <CardTitle className="mt-4">{model.name}</CardTitle>
                <CardDescription>{model.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{'Type'}</span>
                    <Badge variant="secondary">{model.type}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{'Version'}</span>
                    <span className="font-medium">{model.version}</span>
                  </div>
                  {model.validationMetrics && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{'R²'}</span>
                      <span className="font-medium">{formatNumber(model.validationMetrics.r2, 3)}</span>
                    </div>
                  )}
                </div>
                <div className="mt-4 flex flex-wrap gap-1">
                  {model.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4 text-xs text-muted-foreground">
                  {'Updated: '}{formatDateTime(model.updatedAt)}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
