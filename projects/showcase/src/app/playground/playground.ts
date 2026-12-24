import {
  ExpBottomSheet,
  ExpButton,
  ExpButtonGroup,
  ExpChipSet,
  ExpCircularProgress,
  ExpIconButton,
  ExpLinearProgress,
  ExpLoadingIndicator,
  ExpMenuGroup,
  ExpModalNavigationRail,
  ExpModalSideSheet,
  ExpPersonChip,
  ExpRangeSlider,
  ExpSearch,
  ExpSlider,
  ExpStandardBottomSheet,
} from '@adam01230/expressive-angular';
import { EXP_SHAPE_NAMES, ExpShape, ExpShapeName, expShapePath } from '@adam01230/expressive-angular/shape';
import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  InputSignal,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';

import { IconButtonMatrix } from './icon-button-matrix';
import { SplitButtonDemo } from './split-button-demo';
import { ToolbarDemo } from './toolbar-demo';

type Scheme = 'light dark' | 'light' | 'dark';

interface Destination {
  icon: string;
  label: string;
}

interface Person {
  name: string;
  selected: WritableSignal<boolean>;
  locked?: boolean;
}

@Component({
  selector: 'app-playground',
  imports: [
    MatButton,
    MatIconButton,
    ExpBottomSheet,
    ExpShape,
    ExpButton,
    ExpIconButton,
    ExpButtonGroup,
    ExpChipSet,
    ExpPersonChip,
    ExpCircularProgress,
    ExpLinearProgress,
    ExpLoadingIndicator,
    ExpMenuGroup,
    ExpModalNavigationRail,
    ExpModalSideSheet,
    ExpStandardBottomSheet,
    ExpRangeSlider,
    ExpSearch,
    MatIcon,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    ExpSlider,
    ReactiveFormsModule,
    IconButtonMatrix,
    SplitButtonDemo,
    ToolbarDemo,
  ],
  templateUrl: './playground.html',
  styleUrl: './playground.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Playground {
  public readonly page: InputSignal<string> = input('buttons');

  protected readonly scheme: WritableSignal<Scheme> = signal<Scheme>('light dark');
  protected readonly destinations: readonly Destination[] = [
    { icon: 'home', label: 'Home' },
    { icon: 'search', label: 'Search' },
    { icon: 'favorite', label: 'Saved' },
    { icon: 'person', label: 'Profile' },
  ];
  protected readonly currentDestination: WritableSignal<string> = signal('Home');
  protected readonly railExpanded: WritableSignal<boolean> = signal(false);
  protected readonly modalRailOpen: WritableSignal<boolean> = signal(false);
  protected readonly shareTargets: readonly Destination[] = [
    { icon: 'link', label: 'Copy link' },
    { icon: 'mail', label: 'Email' },
    { icon: 'print', label: 'Print' },
  ];
  protected readonly morphShape: WritableSignal<ExpShapeName> = signal('circle');
  protected readonly shapes: readonly { name: ExpShapeName; path: string }[] = EXP_SHAPE_NAMES.map((name) => ({
    name,
    path: expShapePath(name),
  }));
  protected readonly days: readonly string[] = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
    'Public holidays',
  ];
  protected readonly shortSheetOpen: WritableSignal<boolean> = signal(false);
  protected readonly longSheetOpen: WritableSignal<boolean> = signal(false);
  protected readonly sideSheetOpen: WritableSignal<boolean> = signal(false);
  protected readonly sideSheetDetached: WritableSignal<boolean> = signal(false);
  protected readonly searchQuery: WritableSignal<string> = signal('');
  protected readonly searchExpanded: WritableSignal<boolean> = signal(false);
  protected readonly matchingDestinations: Signal<readonly Destination[]> = computed(() =>
    this.destinations.filter((destination) =>
      destination.label.toLowerCase().includes(this.searchQuery().trim().toLowerCase())
    )
  );
  protected readonly disabled: WritableSignal<boolean> = signal(false);
  protected readonly formats: WritableSignal<Record<string, boolean>> = signal({ bold: true, italic: false });
  protected readonly people: readonly Person[] = [
    { name: 'Ada', selected: signal(true) },
    { name: 'Grace', selected: signal(false), locked: true },
    { name: 'Linus', selected: signal(true), locked: true },
    { name: 'Bartholomew Featherstonehaugh', selected: signal(false), locked: true },
    { name: 'Margaret', selected: signal(false) },
  ];
  protected readonly range: WritableSignal<unknown> = signal('week');
  protected readonly size: WritableSignal<unknown> = signal('m');
  protected readonly progress: WritableSignal<number> = signal(40);
  protected readonly volume: FormControl<number | null> = new FormControl(0.3);
  protected readonly orders: string[] = ['Name', 'Date', 'Size'];
  protected readonly sortOrder: WritableSignal<string> = signal('Date');

  private readonly document: Document = inject(DOCUMENT);

  constructor() {
    effect(() => {
      this.document.documentElement.style.colorScheme = this.scheme();
    });
  }

  protected pickScheme(value: unknown): void {
    this.scheme.set(value as Scheme);
  }

  protected toggleFormat(format: string): void {
    this.formats.update((formats) => ({ ...formats, [format]: !formats[format] }));
  }
}
