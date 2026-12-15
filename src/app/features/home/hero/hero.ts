import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Intro section of the home page with the link to create a survey. */
@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {}