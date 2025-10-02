import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProdDashComponent } from './prod-dash/prod-dash.component';
import { ProductsRoutingModule } from './product.routing.module';
import { TabComponent } from './tab/tab.component';
import { MobileComponent } from './mobile/mobile.component';
import { LaptopComponent } from './laptop/laptop.component';
import { AppRoutingModule } from "src/app/app-routing.module";



@NgModule({
  declarations: [
    ProdDashComponent,
    TabComponent,
    MobileComponent,
    LaptopComponent
  ],
  imports: [
    CommonModule,
    ProductsRoutingModule,
  
]
})
export class ProductModule {
  constructor(){
    console.log('Product-module-loaded');
    
  }
 }
