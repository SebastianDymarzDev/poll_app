import { Component, ElementRef, computed, inject, input, model, signal } from '@angular/core';

/** Value that represents all categories, i.e. no filter. */
export const ALL_CATEGORIES = 'all';

/** Dropdown to select a category. Closes on Escape and on clicks outside. */
@Component({
  selector: 'app-category-dropdown',
  templateUrl: './category-dropdown.html',
  styleUrl: './category-dropdown.scss',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(keydown.escape)': 'close()',
  },
})
export class CategoryDropdown {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Selectable categories, without the "all" option. */
  readonly categories = input.required<string[]>();
  /** Selected category, or `ALL_CATEGORIES`. */
  readonly value = model<string>(ALL_CATEGORIES);
  /** Button text while no category is shown. */
  readonly label = input('Sort by categories');
  /** Text of the "all" option, `null` hides it. */
  readonly allLabel = input<string | null>('All Surveys');
  /** Whether the button shows the selected category instead of the label. */
  readonly showSelected = input(false);

  readonly all = ALL_CATEGORIES;
  readonly open = signal(false);

  readonly buttonText = computed(() =>
    this.showSelected() && this.value() && this.value() !== ALL_CATEGORIES
      ? this.value()
      : this.label(),
  );

  /** Opens or closes the menu. */
  toggle(): void {
    this.open.update((isOpen) => !isOpen);
  }

  /** Closes the menu. */
  close(): void {
    this.open.set(false);
  }

  /** Selects a category and closes the menu. */
  select(category: string): void {
    this.value.set(category);
    this.close();
  }

  /** Closes the menu on clicks outside of the component. */
  onDocumentClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }
}