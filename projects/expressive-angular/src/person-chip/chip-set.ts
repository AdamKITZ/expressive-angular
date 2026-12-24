import { ChangeDetectionStrategy, Component } from '@angular/core';

/** A wrapping row of chips. Give it an `aria-label`. Needs the `person-chip` Sass mixin once in the app's styles. */
@Component({
  selector: 'exp-chip-set',
  template: '<ng-content />',
  host: { class: 'exp-chip-set', role: 'group' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpChipSet {}
