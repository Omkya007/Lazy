import { NgModule } from "@angular/core";
import { Router, RouterModule, Routes } from "@angular/router";
import { UserDashComponent } from "./user-dash/user-dash.component";
import { AtviveComponent } from "./atvive/atvive.component";
import { InactiveComponent } from "./inactive/inactive.component";

const routes:Routes=[
   {
    path:'',
    component:UserDashComponent,
    children:[
        {
            path:'active',
            component:AtviveComponent
        },
         {
            path:'inactive',
            component:InactiveComponent
        }
    ]
   } 
]

@NgModule({
    imports:[RouterModule.forChild(routes)],
    exports:[RouterModule]
})

export class UserRouting{

}