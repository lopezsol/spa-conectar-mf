import { bootstrapApplication } from '@angular/platform-browser';
import { singleSpaAngular } from 'single-spa-angular';
import { NgZone } from '@angular/core';
import { ComponenteComponent } from './app/components/componente/componente.component';
import { appConfig } from './app/app.config';
import { App } from './app/app';


// const lifecycles = singleSpaAngular({
//   bootstrapFunction: () => bootstrapApplication(ComponenteComponent, appConfig), //Componente a importar
//   template: '<app-componente></app-componente>', //selector de cada componente
//   NgZone: NgZone,
// });

const lifecycles = singleSpaAngular({
  bootstrapFunction: () => bootstrapApplication(App, appConfig),
  template: '<app-root></app-root>',
  NgZone: 'noop',
});

export const { bootstrap, mount, unmount } = lifecycles;