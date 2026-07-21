import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { HeaderStateService } from '../header-state.service';
import { Icon } from '../icon/icon';

/**
 * Поисковая строка. Два варианта отображения:
 *  - `header`  — иконка в шапке, разворачивающаяся в инпут (desktop);
 *  - `overlay` — инпут внутри полноэкранного оверлея (mobile).
 */
@Component({
  selector: 'app-search-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.scss',
  host: {
    '[class.search--overlay]': 'variant() === "overlay"',
    '[class.search--expanded]': 'state.searchExpanded()',
  },
})
export class SearchBar {
  readonly variant = input<'header' | 'overlay'>('header');

  protected readonly state = inject(HeaderStateService);
  private readonly inputRef = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  constructor() {
    // при разворачивании поиска переводим фокус в инпут;
    // rAF — чтобы к моменту focus() поле уже стало видимым
    effect(() => {
      const input = this.state.searchExpanded() && this.inputRef()?.nativeElement;
      if (input) {
        requestAnimationFrame(() => input.focus());
      }
    });
  }

  protected onIconClick(): void {
    this.state.openSearch();
  }

  protected onFocus(): void {
    // требование ТЗ: при фокусировке поисковой строки разворачивать панель фильтров
    this.state.openFilters();
  }

  protected onInput(event: Event): void {
    this.state.searchQuery.set((event.target as HTMLInputElement).value);
  }

  protected clear(): void {
    this.state.searchQuery.set('');
    this.inputRef()?.nativeElement.focus();
  }

  protected close(): void {
    this.state.closeSearch();
  }
}
