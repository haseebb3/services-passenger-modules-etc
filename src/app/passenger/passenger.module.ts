import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PassengerRoutingModule } from './passenger-routing.module';
import { PassengerDashboardComponent } from './passenger-dashboard/passenger-dashboard.component';
import { PassengerFormComponent } from './passenger-form/passenger-form.component';
import { PassengerCardComponent } from './passenger-card/passenger-card.component';
import { PassengerCountComponent } from './passenger-count/passenger-count.component';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MaterialModule } from '../shared/material.module';

@NgModule({
  declarations: [
    PassengerDashboardComponent,
    PassengerFormComponent,
    PassengerCardComponent,
    PassengerCountComponent
  ],
  imports: [
    CommonModule,
    PassengerRoutingModule,
    MatButtonModule,
    MatSnackBarModule,
    MaterialModule
],
  exports: [
    PassengerDashboardComponent,
    PassengerFormComponent,
    PassengerCardComponent,
    PassengerCountComponent,
    MatSnackBarModule
  ]
})
export class PassengerModule { }
