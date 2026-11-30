import { NgModule } from "@angular/core";
import { type Routes, provideRouter } from "@angular/router";
import { HomeComponent } from "./home/home.component";

const routes: Routes = [
  { path: "", redirectTo: "oblique-breadcrumb", pathMatch: "full" },
  {
    path: "oblique-breadcrumb",
    component: HomeComponent,
    children: [
      {
        path: "some-page",
        component: HomeComponent,
        children: [
          {
            path: "some-sub-page",
            component: HomeComponent,
            data: { breadcrumb: "Sub-Page" },
          },
        ],
      },
    ],
  },
] as const;

@NgModule({
  providers: [provideRouter(routes)],
})
export class AppRoutingModule {}
