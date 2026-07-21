import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { HeaderStateService } from '../header-state.service';
import { Icon } from '../icon/icon';

/**
 * Панель фильтров. Раскрывается при фокусе на поисковой строке.
 *  - `dropdown` — выпадающая панель под шапкой (desktop);
 *  - `sheet`    — секция внутри полноэкранного оверлея (mobile).
 */
@Component({
  selector: 'app-filter-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, Icon],
  templateUrl: './filter-panel.html',
  styleUrl: './filter-panel.scss',
  host: {
    '[class.filters--sheet]': 'variant() === "sheet"',
    '[class.filters--open]': 'state.filtersOpen()',
  },
})
export class FilterPanel {
  readonly variant = input<'dropdown' | 'sheet'>('dropdown');

  protected readonly state = inject(HeaderStateService);
  protected readonly form = this.state.filterForm;

  protected readonly categories = [
    { key: 'tile', label: 'Плитка' },
    { key: 'porcelain', label: 'Керамогранит' },
    { key: 'mosaic', label: 'Мозаика' },
  ];

  protected readonly prices = [
    { key: 'economy', label: 'до 20 €/м²' },
    { key: 'medium', label: '20–50 €/м²' },
    { key: 'premium', label: 'от 50 €/м²' },
  ];

  protected submit(): void {
    // реальный поиск вне рамок задания — просто сворачиваем панель
    this.state.closeSearch();
  }
}
