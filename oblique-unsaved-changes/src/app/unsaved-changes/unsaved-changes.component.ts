import { Component, inject } from "@angular/core";
import { UntypedFormBuilder, type UntypedFormGroup } from "@angular/forms";

@Component({
  selector: "app-unsaved-changes",
  standalone: false,
  templateUrl: "./unsaved-changes.component.html",
})
export class UnsavedChangesComponent {
  protected form: UntypedFormGroup;

  private readonly formBuilder = inject(UntypedFormBuilder);

  constructor() {
    this.form = this.formBuilder.group({ field1: null, field2: null });
  }

  protected save(form: UntypedFormGroup): void {
    form.reset();
  }
}
