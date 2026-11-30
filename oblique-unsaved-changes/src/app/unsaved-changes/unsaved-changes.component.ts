import { Component } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { FormControl, FormGroup } from "@angular/forms";
import { map } from "rxjs";

interface UnsavedChangesForm {
  field1: FormControl<string | null>;
  field2: FormControl<number | null>;
}

@Component({
  selector: "app-unsaved-changes",
  standalone: false,
  templateUrl: "./unsaved-changes.component.html",
})
export class UnsavedChangesComponent {
  protected readonly form = new FormGroup<UnsavedChangesForm>({
    field1: new FormControl<string | null>(null),
    field2: new FormControl<number | null>(null),
  });

  protected readonly dirty = toSignal(
    this.form.events.pipe(map(() => this.form.dirty)),
    { initialValue: this.form.dirty },
  );

  protected readonly value = toSignal(this.form.valueChanges, {
    initialValue: this.form.getRawValue(),
  });

  protected save(form: FormGroup<UnsavedChangesForm>): void {
    form.reset();
  }
}
