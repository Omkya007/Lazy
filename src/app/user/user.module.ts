import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserDashComponent } from './user-dash/user-dash.component';
import { AtviveComponent } from './atvive/atvive.component';
import { InactiveComponent } from './inactive/inactive.component';
import { UserRouting } from './user.routing.module';



@NgModule({
  declarations: [
    UserDashComponent,
    AtviveComponent,
    InactiveComponent
  ],
  imports: [
    CommonModule,
    UserRouting
  ]
})
export class UserModule {
  constructor(){
    console.log('user-mdule-loaded');
    
  }
 }
