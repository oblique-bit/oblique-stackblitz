import { NgModule } from "@angular/core";
import { type Routes, provideRouter } from "@angular/router";
import { HomeComponent } from "./home/home.component";

const routes: Routes = [
  { path: "", redirectTo: "unknown-route", pathMatch: "full" },
  { path: "unknown-route", component: HomeComponent },
  { path: "**", redirectTo: "unknown-route" },
] as const;

@NgModule({
  providers: [provideRouter(routes)],
})
export class AppRoutingModule {}
