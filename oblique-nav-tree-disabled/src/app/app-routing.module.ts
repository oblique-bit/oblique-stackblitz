import { NgModule } from "@angular/core";
import { type Routes, provideRouter } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { TreeItemComponent } from "./tree-item/tree-item.component";

const routes: Routes = [
  { path: "", redirectTo: "nav-tree-disabled", pathMatch: "full" },
  {
    path: "nav-tree-disabled",
    component: HomeComponent,
    children: [
      { path: ":section", component: TreeItemComponent },
      { path: ":section/:subsection", component: TreeItemComponent },
      { path: ":section/:subsection/:leaf", component: TreeItemComponent },
    ],
  },
] as const;

@NgModule({
  providers: [provideRouter(routes)],
})
export class AppRoutingModule {}
