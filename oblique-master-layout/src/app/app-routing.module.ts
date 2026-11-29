import { NgModule } from "@angular/core";
import { type Routes, provideRouter } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { SubPageComponent } from "./sub-page/sub-page.component";
import { RemovableComponent } from "./removable/removable.component";

const routes: Routes = [
  { path: "", redirectTo: "master-layout", pathMatch: "full" },
  { path: "master-layout", component: HomeComponent },
  { path: "menu/sub1", component: SubPageComponent },
  { path: "removable", component: RemovableComponent },
] as const;

@NgModule({
  providers: [provideRouter(routes)],
})
export class AppRoutingModule {}
