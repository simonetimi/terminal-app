import { effect, inject, Injectable, signal } from '@angular/core';
import { CurrentCommand } from '../models/commands';
import { strip } from '../utils/strings';
import { COMMANDS_MESSAGES } from '../lib/commands';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class DisplayService {
  #translateService = inject(TranslateService);
  displayItems = signal<string[]>([]);
  currentCommand = signal<CurrentCommand>({ id: 0, text: '' });

  constructor() {
    this.displayItems.set([
      `<div class="ascii-art">${this.#translateService.instant('welcome')}</div>`,
    ]);

    effect(() => {
      const cmd = strip(this.currentCommand().text).toUpperCase();
      if (!cmd) return;

      if (cmd === 'CLEAR') {
        this.displayItems.set([]);
        return;
      }

      if (cmd in COMMANDS_MESSAGES) {
        const message = this.#translateService.instant(
          COMMANDS_MESSAGES[cmd as keyof typeof COMMANDS_MESSAGES],
        );
        this.displayItems.update((prev) => [...prev, message]);
      } else {
        const message = this.#translateService.instant('results.unknown');
        this.displayItems.update((prev) => [...prev, message]);
      }
    });
  }
}
