import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing-module';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { SentCardsComponent } from './pages/sent-cards/sent-cards';
import { ProfileComponent } from './pages/profile/profile';
import { SubscriptionDetailsComponent } from './pages/subscription-details/subscription-details';
import { SharedModule } from '../../shared/shared-module';


@NgModule({
  declarations: [
    DashboardComponent,
    SentCardsComponent,
    ProfileComponent,
    SubscriptionDetailsComponent
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    SharedModule
  ]
})
export class UserModule { }
