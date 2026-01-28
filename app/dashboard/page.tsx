import { KPIGrid } from './components/KPIGrid';
import { ProcessOverview } from './components/ProcessOverview';
import { mockDashboardKPIs, mockBioprocessRuns } from '@/lib/mock-data';

export const metadata = {
  title: 'Dashboard - BioProcess Platform',
  description: 'Overview of bioprocess operations and key performance indicators',
};

export default function DashboardPage() {
  // In a real app, this data would be fetched from an API
  const kpis = mockDashboardKPIs;
  const activeRuns = mockBioprocessRuns.filter(run => run.status === 'running' || run.status === 'idle');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{'Dashboard'}</h1>
        <p className="text-muted-foreground">
          {'Monitor your bioprocess operations and key metrics'}
        </p>
      </div>

      <KPIGrid kpis={kpis} />

      <div className="grid gap-6 lg:grid-cols-2">
        <ProcessOverview runs={activeRuns} />

        <div className="space-y-6">
          {/* Additional dashboard widgets can be added here */}
        </div>
      </div>
    </div>
  );
}
