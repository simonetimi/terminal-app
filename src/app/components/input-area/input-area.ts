import { Component, inject } from '@angular/core';
import { DisplayService } from '../../services/display-service';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-area',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './input-area.html',
  styleUrl: './input-area.css',
})
export class InputArea {
  #displayService = inject(DisplayService);

  protected inputCommand = new FormControl('');

  onSubmit() {
    const commandValue = this.inputCommand.value ?? '';
    this.#displayService.currentCommand.update((prev) => ({
      id: prev.id + 1,
      text: commandValue,
    }));
    this.inputCommand.reset();
  }
}
