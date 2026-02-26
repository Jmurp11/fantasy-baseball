import { Routes } from '@angular/router';
import { NavShellComponent } from './shared/components/nav-shell/nav-shell.component';

export const routes: Routes = [
  {
    path: '',
    component: NavShellComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.routes').then((m) => m.dashboardRoutes),
      },
      {
        path: 'draft',
        loadChildren: () =>
          import('./features/draft-assistant/draft-assistant.routes').then(
            (m) => m.draftAssistantRoutes
          ),
      },
      {
        path: 'matchup',
        loadChildren: () =>
          import('./features/matchup-analysis/matchup-analysis.routes').then(
            (m) => m.matchupAnalysisRoutes
          ),
      },
      {
        path: 'waivers',
        loadChildren: () =>
          import('./features/waiver-center/waiver-center.routes').then(
            (m) => m.waiverCenterRoutes
          ),
      },
      {
        path: 'trades',
        loadChildren: () =>
          import('./features/trade-lab/trade-lab.routes').then((m) => m.tradeLabRoutes),
      },
      {
        path: 'keepers',
        loadChildren: () =>
          import('./features/keeper-planner/keeper-planner.routes').then(
            (m) => m.keeperPlannerRoutes
          ),
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
