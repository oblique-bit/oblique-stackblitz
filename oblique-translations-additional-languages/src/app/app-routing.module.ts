import { NgModule } from "@angular/core";
import { type Routes, provideRouter } from "@angular/router";
import { Home } from "./home/home";

const routes: Routes = [
  { path: "", redirectTo: "home", pathMatch: "full" },
  { path: "home", component: Home },
] as const;

@NgModule({
  providers: [provideRouter(routes)],
})
export class AppRoutingModule {}
