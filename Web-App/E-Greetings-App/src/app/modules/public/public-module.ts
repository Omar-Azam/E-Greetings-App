import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PublicRoutingModule } from './public-routing-module';
import { HomeComponent } from './pages/home/home';
import { CategoriesComponent } from './pages/categories/categories';
import { TemplateDetailsComponent } from './pages/template-details/template-details';
import { CardEditorComponent } from './pages/card-editor/card-editor';
import { SendCardComponent } from './pages/send-card/send-card';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { FeedbackComponent } from './pages/feedback/feedback';
import { SubscriptionComponent } from './pages/subscription/subscription';
import { SharedModule } from '../../shared/shared-module';


import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    HomeComponent,
    CategoriesComponent,
    TemplateDetailsComponent,
    CardEditorComponent,
    SendCardComponent,
    LoginComponent,
    RegisterComponent,
    FeedbackComponent,
    SubscriptionComponent
  ],
  imports: [
    CommonModule,
    PublicRoutingModule,
    SharedModule,
    FormsModule
  ]
})
export class PublicModule { }
