import { Component, signal } from "@angular/core";
import type { ObINavigationLink } from "@oblique/oblique";

@Component({
  selector: "app-root",
  standalone: false,
  templateUrl: "./app.component.html",
})
export class AppComponent {
  protected topNavigation: ObINavigationLink[] = [
    { url: "oblique-master-layout", label: "Home" },
    {
      children: [
        {
          label: "Sub page",
          url: "sub1",
        },
      ],
      label: "With sub nav",
      url: "menu",
    },
    {
      label: "Removable item",
      url: "menu",
      removable: true,
      id: "removable-item",
    },
  ] as const;
  protected readonly copyrightOptions = signal({currentYear: new Date().getFullYear()});
}
