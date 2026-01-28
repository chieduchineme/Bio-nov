# BioProcess Platform

Advanced biotechnology platform for hybrid modeling, bioprocess optimization, and upstream/downstream analytics.

## Features

- **Dashboard**: Real-time KPIs and process monitoring
- **Workflow Builder**: Visual workflow designer for bioprocess automation
- **Hybrid Modeling**: Mechanistic and data-driven modeling with simulation capabilities
- **Experiments**: DOE, screening, optimization, and validation experiments
- **Real-time Monitoring**: Live tracking of CHO, chromatography, and TFF processes
- **Analytics**: Advanced charts and data visualization

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19.2 + TypeScript
- **State Management**: Zustand + TanStack React Query
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **Charts**: Recharts
- **Real-time**: WebSocket/SignalR support
- **Icons**: Lucide React

## Project Structure

```
├── app/                      # Next.js app router pages
│   ├── dashboard/           # Dashboard with KPIs
│   ├── workflows/           # Workflow builder
│   ├── models/              # Hybrid models
│   ├── experiments/         # DOE & experiments
│   └── api/                 # API routes (mock data)
├── components/              # Reusable UI components
│   ├── layout/             # AppShell, Sidebar, Topbar
│   ├── charts/             # Chart components
│   ├── feedback/           # Loader, ErrorState, EmptyState
│   └── ui/                 # shadcn/ui components
├── features/               # Feature-specific modules
│   ├── bioprocess/         # Bioprocess components & hooks
│   ├── modeling/           # Modeling features
│   └── workflows/          # Workflow features
├── hooks/                  # Custom React hooks
├── services/               # API services & HTTP client
├── store/                  # Zustand stores
├── types/                  # TypeScript type definitions
├── utils/                  # Utility functions
└── lib/                    # Configuration & mock data

```

## Key Concepts

### Data Flow
1. **Authentication**: Mock JWT-based auth with role-based permissions
2. **State Management**: React Query for server state, Zustand for UI state
3. **API Integration**: HTTP client with mock endpoints (ready for real backend)
4. **Real-time Updates**: WebSocket service for live monitoring

### Domain Features
- **Upstream**: CHO cell culture monitoring (temperature, pH, DO, viability, VCD)
- **Downstream**: Purification tracking (chromatography, TFF, yield, purity)
- **Modeling**: Mechanistic, hybrid, data-driven, and statistical models
- **Workflows**: Node-based visual workflow builder

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Mock Data

The application uses mock data for demonstration purposes. All API routes return realistic mock responses that can be easily replaced with real backend integrations.

## Authentication

Mock user credentials (any email/password will work in demo mode):
- Email: scientist@bioprocess.com
- Role: Scientist
- Permissions: Full access to workflows, models, and experiments

## Key Pages

- `/` - Landing page
- `/dashboard` - Main dashboard with KPIs and active processes
- `/workflows` - Workflow list and builder
- `/models` - Model catalog and simulation
- `/experiments` - Experiment design and analysis

## Notes

- Uses Next.js App Router with React Server Components where appropriate
- Fully typed with TypeScript
- Responsive design with mobile support
- Dark mode support via theme toggle
- Optimized for biotechnology and pharmaceutical workflows
