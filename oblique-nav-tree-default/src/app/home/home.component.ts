import { Component,  inject, signal } from "@angular/core";
import { NavigationEnd, Router } from "@angular/router";
import { ObNavTreeItemModel } from "@oblique/oblique";
import { tree } from "./tree";
import { toSignal } from "@angular/core/rxjs-interop";
import { filter, map } from "rxjs";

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
      map((event) => event.urlAfterRedirects === "/oblique-nav-tree-default"),
    ),
  );
}
