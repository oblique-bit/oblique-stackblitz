import {registerLocaleData} from '@angular/common';
import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {provideRouter} from '@angular/router';
import {type ApplicationConfig, LOCALE_ID, provideZonelessChangeDetection} from '@angular/core';
import {provideObliqueConfiguration} from '@oblique/oblique';
import localeDECH from '@angular/common/locales/de-CH';
import localeFRCH from '@angular/common/locales/fr-CH';
import localeITCH from '@angular/common/locales/it-CH';
import localeENCH from '@angular/common/locales/en-CH';
import {routes} from './app.routes';

registerLocaleData(localeDECH);
registerLocaleData(localeFRCH);
registerLocaleData(localeITCH);
registerLocaleData(localeENCH);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideObliqueConfiguration({
      accessibilityStatement: {
        createdOn: new Date("2026-12-04"),
        conformity: "none",
        applicationName: "Oblique Localize pipe example",
        applicationOperator: "accessibility-statement.address",
        contact: [{ email: "oblique@bit.admin.ch" }],
      },
      language: { hasLanguageInUrl: true },
      translate: {
        locales: {
          locales: ["de-CH", "fr-CH", "it-CH", "en-CH"],
          defaultLanguage: "en",
        },
      },
    }),
    { provide: LOCALE_ID, useValue: "en-CH" },
    provideHttpClient(withInterceptorsFromDi()),
  ],
};
