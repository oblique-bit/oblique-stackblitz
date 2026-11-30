import { NgModule } from "@angular/core";
import { type Routes, provideRouter } from "@angular/router";
import { OffCanvasContainerComponent } from "./off-canvas/off-canvas-container.component";

const routes: Routes = [
  { path: "", redirectTo: "off-canvas", pathMatch: "full" },
  { path: "off-canvas", component: OffCanvasContainerComponent, },
] as const;

@NgModule({
  providers: [provideRouter(routes)],
})
export class AppRoutingModule {}
