import { Component, ElementRef, computed, inject, input, model, signal } from '@angular/core';

export const ALL_CATEGORIES = 'all';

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

  /** Kategorien ohne "All Surveys", die Option kommt automatisch dazu. */
  readonly categories = input.required<string[]>();
  /** Gewählte Kategorie, ALL_CATEGORIES für alle. Zweiseitig bindbar mit [(value)]. */
  readonly value = model<string>(ALL_CATEGORIES);
  /** Text auf dem Button. */
  readonly label = input('Sort by categories');
  /** Erste Option für "alle", null blendet sie aus. */
  readonly allLabel = input<string | null>('All Surveys');
  /** true: Button zeigt die gewählte Kategorie statt des Labels. */
  readonly showSelected = input(false);

  readonly all = ALL_CATEGORIES;
  readonly open = signal(false);

  readonly buttonText = computed(() =>
    this.showSelected() && this.value() && this.value() !== ALL_CATEGORIES
      ? this.value()
      : this.label(),
  );

  toggle(): void {
    this.open.update((o) => !o);
  }

  close(): void {
    this.open.set(false);
  }

  select(category: string): void {
    this.value.set(category);
    this.close();
  }

  onDocumentClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }
}