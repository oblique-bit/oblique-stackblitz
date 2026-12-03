import { Component, signal } from "@angular/core";
import type { ObINavigationLink } from "@oblique/oblique";

@Component({
  selector: "app-root",
  standalone: false,
  templateUrl: "./app.component.html",
})
export class AppComponent {
  protected topNavigation: ObINavigationLink[] = [
    { url: "oblique-language-change-on-date-pipe-example", label: "Home" },
  ] as const;
  protected readonly copyrightOptions = signal({currentYear: new Date().getFullYear()});
}
