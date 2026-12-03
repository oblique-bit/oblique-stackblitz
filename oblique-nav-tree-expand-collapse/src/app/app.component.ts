import { Component, signal } from "@angular/core";
import type { ObINavigationLink } from "@oblique/oblique";

@Component({
  selector: "app-root",
  standalone: false,
  templateUrl: "./app.component.html",
})
export class AppComponent {
  protected topNavigation: ObINavigationLink[] = [
    { url: "oblique-nav-tree-expand-collapse", label: "Home" },
  ] as const;
  protected readonly copyrightOptions = signal({currentYear: new Date().getFullYear()});
}
