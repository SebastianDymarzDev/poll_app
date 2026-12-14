import { Component, output } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  /** Ziel noch offen (Route zum Erstellen gibt es noch nicht). */
  readonly newSurvey = output<void>();
}