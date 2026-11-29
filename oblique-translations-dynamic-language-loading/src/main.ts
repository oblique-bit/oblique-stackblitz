import { provideZonelessChangeDetection } from "@angular/core";
import { platformBrowser } from "@angular/platform-browser";
import { provideObliqueConfiguration } from "@oblique/oblique";
import { type Observable, delay, firstValueFrom, of } from "rxjs";

import { AppModule } from "./app/app.module";
interface DynamicLocales {
  locales: string[];
  defaultLanguage: string;
  disabled: boolean;
}

const loadingDelay = 300;
const loadLocalesFromBackend = (): Observable<DynamicLocales> =>
  of({
    locales: ["de-CH", "fr-CH", "it-CH", "en-CH"],
    defaultLanguage: "en",
    disabled: false,
  }).pipe(delay(loadingDelay));

firstValueFrom(loadLocalesFromBackend())
  .then(async (locales) =>
    platformBrowser().bootstrapModule(AppModule, {
      applicationProviders: [
        provideZonelessChangeDetection(),
        provideObliqueConfiguration({
          accessibilityStatement: {
            createdOn: new Date("2025-09-26"),
            conformity: "none",
            applicationName: "header.title",
            applicationOperator: "accessibility-statement.address",
            contact: [{ email: "oblique@bit.admin.ch" }],
          },
          translate: {
            locales,
          },
        }),
      ],
    }),
  )
  .catch((err: unknown) => console.error(err));
