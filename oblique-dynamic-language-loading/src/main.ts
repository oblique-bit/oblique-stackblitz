import { provideZonelessChangeDetection } from "@angular/core";
import { platformBrowser } from "@angular/platform-browser";
import { provideObliqueConfiguration } from "@oblique/oblique";
import { type Observable, delay, firstValueFrom, of } from "rxjs";

import { AppModule } from "./app/app.module";
interface DynamicLocales {
  locales: string[];
  defaultLanguage: string;
}

const loadLocalesFromBackend = (): Observable<DynamicLocales> =>
  of({
    locales: ["de-CH", "fr-CH", "it-CH", "en-CH", "es",],
    defaultLanguage: "en",
  // eslint-disable-next-line @typescript-eslint/no-magic-numbers
  }).pipe(delay(300));

firstValueFrom(loadLocalesFromBackend())
  .then(async (locales) =>
    platformBrowser().bootstrapModule(AppModule, {
      applicationProviders: [
        provideZonelessChangeDetection(),
        provideObliqueConfiguration({
          accessibilityStatement: {
            createdOn: new Date("2025-09-26"),
            conformity: "none",
            applicationName: "Oblique Translations example",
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
