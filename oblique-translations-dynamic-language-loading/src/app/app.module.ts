import {registerLocaleData} from "@angular/common";
import {
  provideHttpClient,
  withInterceptorsFromDi,
  withXhr,
} from "@angular/common/http";
import localeDECH from "@angular/common/locales/de-CH";
import localeENCH from "@angular/common/locales/en-CH";
import localeFRCH from "@angular/common/locales/fr-CH";
import localeITCH from "@angular/common/locales/it-CH";
import { NgModule, inject } from "@angular/core";
import {BrowserModule} from "@angular/platform-browser";
import { ObMasterLayoutConfig, ObMasterLayoutModule } from "@oblique/oblique";

import {AppRoutingModule} from "./app-routing.module";
import {AppComponent} from "./app.component";
import {TranslationsComponent} from "./translations/translations.component";
import {TranslatePipe} from '@ngx-translate/core';

registerLocaleData(localeDECH);
registerLocaleData(localeENCH);
registerLocaleData(localeFRCH);
registerLocaleData(localeITCH);

@NgModule({
  imports: [
    BrowserModule,
    AppRoutingModule,
    ObMasterLayoutModule,
    TranslatePipe,
  ],
  declarations: [AppComponent, TranslationsComponent],
  providers: [provideHttpClient(withXhr(), withInterceptorsFromDi())],
  bootstrap: [AppComponent],
})
export class AppModule {
  constructor() {
    const masterLayoutConfig = inject(ObMasterLayoutConfig);
    masterLayoutConfig.homePageRoute = "/translations-dynamic-language-loading";
  }
}
