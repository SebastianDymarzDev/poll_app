import { Component, computed, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';

export type HeaderTheme = 'dark' | 'light';

@Component({
  selector: 'app-header',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  /** dark: dunkler Hintergrund (Startseite), light: heller Hintergrund (Umfrage). */
  readonly theme = input<HeaderTheme>('dark');
  /** true: Logo verlinkt auf die Startseite. */
  readonly homeLink = input(false);

  readonly logoSrc = computed(() =>
    this.theme() === 'dark' ? 'images/logo_orange.png' : 'images/logo_purple_dark.png',
  );
}