import {LOCALE_ID, NgModule, inject, provideAppInitializer, signal} from "@angular/core";
import {BrowserModule} from "@angular/platform-browser";
import { registerLocaleData } from "@angular/common";
import localeEnCH from "@angular/common/locales/en-CH";
import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
  withInterceptorsFromDi,
  withXhr,
} from "@angular/common/http";
import { type Routes, provideRouter } from "@angular/router";
import { TranslatePipe } from "@ngx-translate/core";
import {
  ObMasterLayoutConfig,
  ObMasterLayoutModule,
  type ObTBanner,
  provideObliqueConfiguration,
} from "@oblique/oblique";
import {AppRoutingModule} from "./app-routing.module";
import {HomeComponent} from "./home/home.component";
import {fakeBannerInterceptor} from "./fake-banner.interceptor";
import { AppComponent } from "./app.component";

registerLocaleData(localeEnCH);

const banner = signal<ObTBanner>(undefined);
const routes: Routes = [
  { path: "", redirectTo: "oblique-async-banner", pathMatch: "full" },
  { path: "oblique-async-banner", component: HomeComponent },
] as const;

@NgModule({
  imports: [
    BrowserModule,
    AppRoutingModule,
    ObMasterLayoutModule,
    TranslatePipe,
  ],
  declarations: [AppComponent, HomeComponent],
  providers: [
    provideAppInitializer(() => {
      inject(HttpClient)
        .get<ObTBanner>("/api/banner")
        .subscribe((response) => {
          banner.set(response);
        });
    }),
    provideRouter(routes),
    provideObliqueConfiguration({
      accessibilityStatement: {
        createdOn: new Date("2026-12-04"),
        conformity: "none",
        applicationName: "Oblique Banner Async example",
        applicationOperator: "accessibility-statement.address",
        contact: [{ email: "oblique@bit.admin.ch" }],
      },
      banner: banner.asReadonly(),
    }),
    { provide: LOCALE_ID, useValue: "en-CH" },
    provideHttpClient(
      withXhr(),
      withInterceptorsFromDi(),
      withInterceptors([fakeBannerInterceptor]),
    ),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {
  constructor() {
    const masterLayoutConfig = inject(ObMasterLayoutConfig);
    masterLayoutConfig.homePageRoute = "/oblique-async-banner";
  }
}

