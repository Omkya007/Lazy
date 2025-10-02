import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './shared/components/dashboard/dashboard.component';
import { ProdDashComponent } from './product/prod-dash/prod-dash.component';
import { UserDashComponent } from './user/user-dash/user-dash.component';

const routes: Routes = [
  {
    path:'',
    component:DashboardComponent
  },
  {
    path:'products',
    // 
    loadChildren:()=> import('./product/product.module').then(m=> m.ProductModule)
  },
  {
    path:'users',
    // component:UserDashComponent
    loadChildren:()=> import('./user/user.module').then(m=> m.UserModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{preloadingStrategy:PreloadAllModules})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
