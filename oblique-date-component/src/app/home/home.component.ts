import { Component } from "@angular/core";

@Component({
  selector: "app-home",
  standalone: false,
  templateUrl: "./home.component.html",
})
export class HomeComponent {
  protected exampleDate = new Date("2025-05-12");
}
