import { Component, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router } from "@angular/router";
import type { ObNavTreeItemModel } from "@oblique/oblique";
import { type Observable, filter, map } from "rxjs";
import { DataService } from "./data.service";

@Component({
  selector: "app-home",
  standalone: false,
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.scss",
})
export class HomeComponent {
  protected readonly items = toSignal(inject(DataService).getData());
  protected readonly isRoot = toSignal(
    inject(Router).events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects === "/oblique-nav-tree-service"),
    ),
    { initialValue: inject(Router).url === "/oblique-nav-tree-service" },
  );
}
