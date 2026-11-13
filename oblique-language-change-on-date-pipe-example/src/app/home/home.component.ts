import {
  ChangeDetectionStrategy,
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
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  now = Date.now();
  private readonly changeDetector = inject(ChangeDetectorRef);

  // Temporary solution until ObDatePipe supports zoneless
  constructor() {
    inject(TranslateService)
      .onLangChange.pipe(takeUntilDestroyed())
      .subscribe(() => this.changeDetector.markForCheck());
  }
}
