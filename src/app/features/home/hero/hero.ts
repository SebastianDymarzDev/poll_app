import { Component, inject } from '@angular/core';
import { CreateDialogService } from '../../../core/services/create-dialog.service';

/** Intro section of the home page with the button to create a survey. */
@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly createDialog = inject(CreateDialogService);
}