import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import type { ObINavigationLink } from "@oblique/oblique";

@Component({
  selector: "app-root",
  standalone: false,
  templateUrl: "./app.component.html",
})
export class AppComponent {
  protected topNavigation: ObINavigationLink[] = [
    { url: "oblique-banner", label: "Home" },
  ] as const;
  protected readonly copyrightOptions = signal({
    currentYear: new Date().getFullYear(),
  });
}
