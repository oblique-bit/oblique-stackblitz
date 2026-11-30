import { Component, inject, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router } from "@angular/router";
import { ObNavTreeItemModel } from "@oblique/oblique";
import { filter, map } from "rxjs";
import { tree } from "./tree";

@Component({
  selector: "app-home",
  standalone: false,
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.scss",
})
export class HomeComponent {
  protected readonly items = signal(
    tree.items.map((item) => new ObNavTreeItemModel(item)),
  ).asReadonly();

  protected readonly isRoot = toSignal(
    inject(Router).events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(
        (event) =>
          event.urlAfterRedirects === "/oblique-nav-tree-expand-collapse",
      ),
    ),
    {
      initialValue: inject(Router).url === "/oblique-nav-tree-expand-collapse",
    },
  );
}
