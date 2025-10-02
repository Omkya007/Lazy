import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ProdDashComponent } from "./prod-dash/prod-dash.component";
import { MobileComponent } from "./mobile/mobile.component";
import { TabComponent } from "./tab/tab.component";
import { LaptopComponent } from "./laptop/laptop.component";

const routes:Routes=[
    {
        path:'',
        component:ProdDashComponent,
        children:[
            {
                path:'mobiles',
                component:MobileComponent
            },
             {
                path:'tabs',
                component:TabComponent
            },{
                
                path:'laptop',
                component:LaptopComponent
            
            }
        ]
    }
]
@NgModule({
    imports:[RouterModule.forChild(routes)],
    exports:[RouterModule]
})
export class ProductsRoutingModule{

}