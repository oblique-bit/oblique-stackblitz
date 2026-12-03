import { Component, signal } from "@angular/core";

@Component({
  selector: "app-root",
  standalone: false,
  templateUrl: "./app.component.html",
})
export class AppComponent {
  protected readonly copyrightOptions = signal({currentYear: new Date().getFullYear()});
}
