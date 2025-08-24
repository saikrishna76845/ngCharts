import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LineComponent } from './charts/line/line.component';
import { BarComponent } from './charts/bar/bar.component';

const routes: Routes = [
  {path:'', component: LineComponent},
  {path:'line', component:LineComponent},
  {path: 'bar', component: BarComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
