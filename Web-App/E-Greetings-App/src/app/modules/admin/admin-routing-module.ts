import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard';
import { TemplatesManagementComponent } from './pages/templates-management/templates-management';
import { UsersManagementComponent } from './pages/users-management/users-management';
import { FeedbackManagementComponent } from './pages/feedback-management/feedback-management';
import { SubscriptionsManagementComponent } from './pages/subscriptions-management/subscriptions-management';
import { ReportsComponent } from './pages/reports/reports';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'templates', component: TemplatesManagementComponent },
  { path: 'users', component: UsersManagementComponent },
  { path: 'feedback', component: FeedbackManagementComponent },
  { path: 'subscriptions', component: SubscriptionsManagementComponent },
  { path: 'reports', component: ReportsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
