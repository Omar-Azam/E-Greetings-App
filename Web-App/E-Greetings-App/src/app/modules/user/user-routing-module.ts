import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard';
import { SentCardsComponent } from './pages/sent-cards/sent-cards';
import { ProfileComponent } from './pages/profile/profile';
import { SubscriptionDetailsComponent } from './pages/subscription-details/subscription-details';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'sent-cards', component: SentCardsComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'subscription', component: SubscriptionDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
