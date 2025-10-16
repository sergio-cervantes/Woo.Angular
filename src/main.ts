import { App } from './app/app';
import { appConfig } from './app/app.config';
import { bootstrapApplication, provideProtractorTestingSupport } from '@angular/platform-browser';


bootstrapApplication(App, appConfig);
