import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home';
import { CategoriesComponent } from './pages/categories/categories';
import { TemplateDetailsComponent } from './pages/template-details/template-details';
import { CardEditorComponent } from './pages/card-editor/card-editor';
import { SendCardComponent } from './pages/send-card/send-card';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { FeedbackComponent } from './pages/feedback/feedback';
import { SubscriptionComponent } from './pages/subscription/subscription';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'template/:id', component: TemplateDetailsComponent },
  { path: 'editor/:id', component: CardEditorComponent },
  { path: 'send/:id', component: SendCardComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'feedback', component: FeedbackComponent },
  { path: 'subscription', component: SubscriptionComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }
