import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { TemplatesManagementComponent } from './pages/templates-management/templates-management';
import { UsersManagementComponent } from './pages/users-management/users-management';
import { FeedbackManagementComponent } from './pages/feedback-management/feedback-management';
import { SubscriptionsManagementComponent } from './pages/subscriptions-management/subscriptions-management';
import { ReportsComponent } from './pages/reports/reports';
import { SharedModule } from '../../shared/shared-module';
import { AdminSidebar } from './components/admin-sidebar/admin-sidebar';


@NgModule({
  declarations: [
    DashboardComponent,
    TemplatesManagementComponent,
    UsersManagementComponent,
    FeedbackManagementComponent,
    SubscriptionsManagementComponent,
    ReportsComponent,
    AdminSidebar
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    SharedModule
  ]
})
export class AdminModule { }
