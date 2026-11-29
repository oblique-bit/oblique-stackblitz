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
      url: "translations-dynamic-language-loading",
      label: "Translations (Dynamic language loading)",
    },
  ] as const;
}
