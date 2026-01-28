'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TimeSeriesChart } from '@/components/charts/TimeSeriesChart'
import { HeatmapChart } from '@/components/charts/HeatmapChart'
import { Badge } from '@/components/ui/badge'
import { Activity, TrendingUp, AlertCircle } from 'lucide-react'

export default function MonitoringPage() {
  const mockTimeSeriesData = [
    { timestamp: '00:00', temperature: 37.0, pH: 7.2, DO: 45 },
    { timestamp: '04:00', temperature: 37.1, pH: 7.1, DO: 48 },
    { timestamp: '08:00', temperature: 36.9, pH: 7.3, DO: 46 },
    { timestamp: '12:00', temperature: 37.2, pH: 7.2, DO: 50 },
    { timestamp: '16:00', temperature: 37.0, pH: 7.1, DO: 47 },
    { timestamp: '20:00', temperature: 37.1, pH: 7.2, DO: 49 },
  ]

  const mockHeatmapData = [
    { x: 'Reactor 1', y: 'Temp', value: 37.0 },
    { x: 'Reactor 1', y: 'pH', value: 7.2 },
    { x: 'Reactor 1', y: 'DO', value: 48 },
    { x: 'Reactor 2', y: 'Temp', value: 36.8 },
    { x: 'Reactor 2', y: 'pH', value: 7.1 },
    { x: 'Reactor 2', y: 'DO', value: 45 },
    { x: 'Reactor 3', y: 'Temp', value: 37.2 },
    { x: 'Reactor 3', y: 'pH', value: 7.3 },
    { x: 'Reactor 3', y: 'DO', value: 50 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance">Real-time Monitoring</h1>
        <p className="text-muted-foreground mt-2">Monitor live bioprocess parameters and system health</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Processes</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">3 upstream, 9 downstream</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.5%</div>
            <p className="text-xs text-muted-foreground">All systems operational</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">1 warning, 1 info</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="timeseries" className="space-y-4">
        <TabsList>
          <TabsTrigger value="timeseries">Time Series</TabsTrigger>
          <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="timeseries" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Process Parameters Over Time</CardTitle>
              <CardDescription>Real-time tracking of critical bioprocess parameters</CardDescription>
            </CardHeader>
            <CardContent>
              <TimeSeriesChart data={mockTimeSeriesData} xKey="timestamp" yKeys={['temperature', 'pH', 'DO']} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="heatmap" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Reactor Status Heatmap</CardTitle>
              <CardDescription>Cross-reactor parameter comparison</CardDescription>
            </CardHeader>
            <CardContent>
              <HeatmapChart data={mockHeatmapData} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Alerts</CardTitle>
              <CardDescription>Recent warnings and notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Badge variant="secondary">Warning</Badge>
                <div className="flex-1">
                  <p className="text-sm font-medium">Temperature drift detected</p>
                  <p className="text-xs text-muted-foreground">Reactor 2 - 5 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Badge variant="outline">Info</Badge>
                <div className="flex-1">
                  <p className="text-sm font-medium">Scheduled maintenance reminder</p>
                  <p className="text-xs text-muted-foreground">System - 15 minutes ago</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
