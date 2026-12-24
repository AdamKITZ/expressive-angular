import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatIcon } from '@angular/material/icon';

import { ExpChipSet } from './chip-set';
import { ExpPersonChip } from './person-chip';

@Component({
  imports: [ExpChipSet, ExpPersonChip, MatIcon],
  template: `
    <exp-chip-set aria-label="Players">
      <button expPersonChip [(selected)]="ada"><span expChipAvatar>AL</span> Ada</button>
      <button expPersonChip [(selected)]="grace"><span expChipAvatar>GH</span> Grace <mat-icon>lock</mat-icon></button>
    </exp-chip-set>
  `,
})
class Host {
  public readonly ada = signal(true);
  public readonly grace = signal(false);
}

describe('ExpPersonChip', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const buttons = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'));
    const pressed = () => buttons.map((button) => button.getAttribute('aria-pressed'));
    return { fixture, host: fixture.componentInstance, buttons, pressed };
  }

  it('toggles only the clicked chip, writes it back and announces it as pressed', async () => {
    const { fixture, host, buttons, pressed } = await setup();
    expect(pressed()).toEqual(['true', 'false']);

    buttons[1].click();
    await fixture.whenStable();
    expect([host.ada(), host.grace()]).toEqual([true, true]);
    expect(pressed()).toEqual(['true', 'true']);

    buttons[0].click();
    await fixture.whenStable();
    expect([host.ada(), host.grace()]).toEqual([false, true]);
    expect(pressed()).toEqual(['false', 'true']);
  });

  it('is named by its label alone, without the avatar and the icon', async () => {
    const { buttons } = await setup();
    const name = buttons[1].cloneNode(true) as HTMLElement;
    name.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove());

    expect(name.textContent.trim()).toBe('Grace');
  });
});
