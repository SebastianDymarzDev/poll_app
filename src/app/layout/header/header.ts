import { Component, computed, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';

/** Background the header is placed on. */
export type HeaderTheme = 'dark' | 'light';

/** Page header with the logo. Projected content is placed on the right. */
@Component({
  selector: 'app-header',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  /** Determines the logo variant. */
  readonly theme = input<HeaderTheme>('dark');
  /** Whether the logo links to the home page. */
  readonly homeLink = input(false);
  /** Emits when the linked logo is clicked. */
  readonly logoClick = output<void>();

  readonly logoSrc = computed(() =>
    this.theme() === 'dark' ? 'images/logo_orange.png' : 'images/logo_purple_dark.png',
  );
}