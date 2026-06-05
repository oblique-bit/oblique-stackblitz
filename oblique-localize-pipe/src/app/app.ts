import {Component, signal} from '@angular/core';
import { TranslatePipe } from "@ngx-translate/core";
import {type ObINavigationLink, ObMasterLayoutModule} from '@oblique/oblique';

@Component({
  selector: "app-root",
  imports: [ObMasterLayoutModule, TranslatePipe],
  templateUrl: "./app.html",
})
export class App {
  protected topNavigation: ObINavigationLink[] = [
    { url: "oblique-master-layout", label: "Home" },
  ] as const;
  protected readonly copyrightOptions = signal({
    currentYear: new Date().getFullYear(),
  });
}
