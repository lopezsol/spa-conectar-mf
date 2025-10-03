import { bootstrapApplication } from '@angular/platform-browser';
import { singleSpaAngular } from 'single-spa-angular';
import { NgZone } from '@angular/core';
import { HomeComponent } from './app/home/home/home.component';
import { App } from './app/app';
import { appConfig } from './app/app.config';

const lifecycles = singleSpaAngular({
  bootstrapFunction: () => bootstrapApplication(App, appConfig),
  template: '<app-root></app-root>',
  NgZone: NgZone,
});

export const { bootstrap, mount, unmount } = lifecycles;