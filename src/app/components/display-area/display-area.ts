import { Component, inject } from '@angular/core';
import { DisplayService } from '../../services/display-service';

@Component({
  selector: 'app-display-area',
  imports: [],
  templateUrl: './display-area.html',
  styleUrl: './display-area.css',
})
export class DisplayArea {
  #displayService = inject(DisplayService);

  displayItems = this.#displayService.displayItems;
}
