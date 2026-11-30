import { LOCALE_ID, NgModule, inject } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { registerLocaleData } from "@angular/common";
import localeENCH from "@angular/common/locales/en-CH";
import { AppComponent } from "./app.component";
import {
  ObButtonModule,
  ObMasterLayoutConfig,
  ObMasterLayoutModule,
  ObOffCanvasModule,
  provideObliqueConfiguration,
} from "@oblique/oblique";
import { OffCanvasContainerComponent } from "./off-canvas/off-canvas-container.component";
import {
  provideHttpClient,
  withInterceptorsFromDi,
  withXhr,
} from "@angular/common/http";
import { TranslatePipe } from "@ngx-translate/core";
import { AppRoutingModule } from "./app-routing.module";
import { MatButton } from "@angular/material/button";

registerLocaleData(localeENCH);


@NgModule({
  imports: [BrowserModule, ObMasterLayoutModule, ObOffCanvasModule, TranslatePipe, AppRoutingModule, MatButton, ObButtonModule],
  declarations: [AppComponent, OffCanvasContainerComponent],
  providers: [
    provideObliqueConfiguration({
      accessibilityStatement: {
        createdOn: new Date("2025-09-26"),
        conformity: "none",
        applicationName: "Oblique Off Canvas example",
        applicationOperator: "accessibility-statement.address",
        contact: [{ email: "oblique@bit.admin.ch" }],
      },
      translate: { locales: { locales: ["en-CH"] } },
    }),
    { provide: LOCALE_ID, useValue: "en-CH" },
    provideHttpClient(withXhr(), withInterceptorsFromDi()),
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
  constructor() {
    const masterLayoutConfig = inject(ObMasterLayoutConfig);
    masterLayoutConfig.layout.hasOffCanvas = true;
    masterLayoutConfig.homePageRoute = 'off-canvas';
  }
}
