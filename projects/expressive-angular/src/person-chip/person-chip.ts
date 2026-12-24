import { ChangeDetectionStrategy, Component, model, ModelSignal } from '@angular/core';

/**
 * One person in an `exp-chip-set`, as a toggle button (Compose `InputChip` with an avatar). The picture or initials
 * carry the attribute `expChipAvatar`, a `mat-icon` sits at the end, and everything else is the label. Needs the
 * `person-chip` Sass mixin once in the app's styles.
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- camelCase like the library's other button attributes
  selector: 'button[expPersonChip]',
  template: `
    <span class="exp-person-chip-avatar" aria-hidden="true"><ng-content select="[expChipAvatar]" /></span>
    <span class="exp-person-chip-label"><ng-content /></span>
    <ng-content select="mat-icon" />
  `,
  host: {
    class: 'exp-person-chip',
    type: 'button',
    '[attr.aria-pressed]': 'selected()',
    '(click)': 'selected.set(!selected())',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpPersonChip {
  public readonly selected: ModelSignal<boolean> = model(false);
}
