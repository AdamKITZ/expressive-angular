import { ExpChipSet, ExpPersonChip } from '@adam01230/expressive-angular';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

/** Must render the same scene as `PersonChipTest.states` in reference/compose. */
@Component({
  selector: 'app-person-chip-reference',
  imports: [ExpChipSet, ExpPersonChip, MatIcon],
  template: `
    <div class="scene" data-reference>
      @for (disabled of [false, true]; track disabled) {
        <exp-chip-set aria-label="States">
          <button expPersonChip [disabled]="disabled">
            <span expChipAvatar class="avatar"></span><span class="label"></span>
          </button>
          <button expPersonChip [selected]="true" [disabled]="disabled">
            <span expChipAvatar class="avatar"></span><span class="label"></span>
          </button>
          <button expPersonChip [selected]="true" [disabled]="disabled">
            <span expChipAvatar class="avatar"></span><span class="label"></span><mat-icon class="icon" />
          </button>
        </exp-chip-set>
      }
    </div>
  `,
  styles: `
    @use '../../reference/compose-light-scheme' as compose;

    .scene {
      @include compose.compose-light-scheme;
      position: fixed;
      top: 0;
      left: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 12px;
      background: var(--mat-sys-surface);
    }

    .avatar {
      background: var(--mat-sys-primary);
    }

    .label {
      display: block;
      width: 48px;
      height: 20px;
      background: currentColor;
    }

    .icon {
      border-radius: 50%;
      background: currentColor;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonChipReference {}
