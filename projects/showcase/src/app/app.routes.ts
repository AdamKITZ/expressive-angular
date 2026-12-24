import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'buttons' },
  {
    path: 'reference/bottom-sheet',
    loadComponent: () => import('./reference/bottom-sheet').then((m) => m.BottomSheetReference),
  },
  {
    path: 'reference/standard-bottom-sheet',
    loadComponent: () => import('./reference/standard-bottom-sheet').then((m) => m.StandardBottomSheetReference),
  },
  {
    path: 'reference/button',
    loadComponent: () => import('./reference/button').then((m) => m.ButtonReference),
  },
  {
    path: 'reference/button-group',
    loadComponent: () => import('./reference/button-group').then((m) => m.ButtonGroupReference),
  },
  {
    path: 'reference/card',
    loadComponent: () => import('./reference/card').then((m) => m.CardReference),
  },
  {
    path: 'reference/circular-progress',
    loadComponent: () => import('./reference/circular-progress').then((m) => m.CircularProgressReference),
  },
  {
    path: 'reference/material-shapes',
    loadComponent: () => import('./reference/material-shapes').then((m) => m.MaterialShapesReference),
  },
  {
    path: 'reference/corner-large-increased',
    loadComponent: () => import('./reference/corner-large-increased').then((m) => m.CornerLargeIncreased),
  },
  {
    path: 'reference/linear-progress',
    loadComponent: () => import('./reference/linear-progress').then((m) => m.LinearProgressReference),
  },
  {
    path: 'reference/loading-indicator',
    loadComponent: () => import('./reference/loading-indicator').then((m) => m.LoadingIndicatorReference),
  },
  {
    path: 'reference/icon-button-colors',
    loadComponent: () => import('./reference/icon-button-colors').then((m) => m.IconButtonColorsReference),
  },
  {
    path: 'reference/icon-button-sizes',
    loadComponent: () => import('./reference/icon-button-sizes').then((m) => m.IconButtonSizesReference),
  },
  {
    path: 'reference/material-buttons',
    loadComponent: () => import('./reference/material-buttons').then((m) => m.MaterialButtonsReference),
  },
  {
    path: 'reference/menu',
    loadComponent: () => import('./reference/menu').then((m) => m.MenuReference),
  },
  {
    path: 'reference/navigation-bar',
    loadComponent: () => import('./reference/navigation-bar').then((m) => m.NavigationBarReference),
  },
  {
    path: 'reference/modal-navigation-rail',
    loadComponent: () => import('./reference/modal-navigation-rail').then((m) => m.ModalNavigationRailReference),
  },
  {
    path: 'reference/search',
    loadComponent: () => import('./reference/search').then((m) => m.SearchReference),
  },
  {
    path: 'reference/navigation-rail',
    loadComponent: () => import('./reference/navigation-rail').then((m) => m.NavigationRailReference),
  },
  {
    path: 'reference/person-chip',
    loadComponent: () => import('./reference/person-chip').then((m) => m.PersonChipReference),
  },
  {
    path: 'reference/range-slider',
    loadComponent: () => import('./reference/range-slider').then((m) => m.RangeSliderReference),
  },
  {
    path: 'reference/segmented-list',
    loadComponent: () => import('./reference/segmented-list').then((m) => m.SegmentedListReference),
  },
  {
    path: 'reference/slider',
    loadComponent: () => import('./reference/slider').then((m) => m.SliderReference),
  },
  {
    path: 'reference/vertical-slider',
    loadComponent: () => import('./reference/vertical-slider').then((m) => m.VerticalSliderReference),
  },
  {
    path: 'reference/split-button',
    loadComponent: () => import('./reference/split-button').then((m) => m.SplitButtonReference),
  },
  {
    path: 'reference/split-button-sizes',
    loadComponent: () => import('./reference/split-button-sizes').then((m) => m.SplitButtonSizesReference),
  },
  {
    path: 'reference/floating-toolbar',
    loadComponent: () => import('./reference/floating-toolbar').then((m) => m.FloatingToolbarReference),
  },
  {
    path: 'reference/floating-toolbar-fab',
    loadComponent: () => import('./reference/floating-toolbar-fab').then((m) => m.FloatingToolbarFabReference),
  },
  {
    path: 'reference/docked-toolbar',
    loadComponent: () => import('./reference/docked-toolbar').then((m) => m.DockedToolbarReference),
  },
  {
    path: ':page',
    loadComponent: () => import('./playground/playground').then((m) => m.Playground),
  },
];
