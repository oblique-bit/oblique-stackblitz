import { Component } from "@angular/core";
import type { ObINavigationLink } from "@oblique/oblique";

@Component({
  selector: "app-root",
  standalone: false,
  templateUrl: "./app.component.html",
})
export class AppComponent {
  topNavigation: ObINavigationLink[] = [
    {
      url: "nav-tree-expand-collapse",
      label: "Nav tree (expand / collapse)",
    },
  ] as const;
}
