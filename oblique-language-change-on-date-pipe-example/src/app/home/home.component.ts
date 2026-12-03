import {
  ChangeDetectorRef,
  Component,
  inject,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { TranslateService } from "@ngx-translate/core";

@Component({
  selector: "app-home",
  standalone: false,
  templateUrl: "./home.component.html",
})
export class HomeComponent {
  protected now = Date.now();
  private readonly changeDetector = inject(ChangeDetectorRef);

  // Temporary solution until ObDatePipe supports zoneless
  constructor() {
    inject(TranslateService)
      .onLangChange.pipe(takeUntilDestroyed())
      .subscribe(() => this.changeDetector.markForCheck());
  }
}
