import { Injectable, signal } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

/**
 * Единая точка состояния шапки: компоненты не знают друг о друге
 * и общаются только через этот сервис (signals + reactive form).
 */
@Injectable({ providedIn: 'root' })
export class HeaderStateService {
  /** Поисковая строка развёрнута (desktop — на месте меню, mobile — оверлей). */
  readonly searchExpanded = signal(false);

  /** Панель фильтров раскрыта (по фокусу на поисковой строке). */
  readonly filtersOpen = signal(false);

  /** Текущий текст поискового запроса. */
  readonly searchQuery = signal('');

  /** Desktop-раскладка (>= 1024px). */
  readonly isDesktop = signal(this.desktopQuery.matches);

  /** Форма фильтров — живёт в сервисе, чтобы состояние переживало смену раскладки. */
  readonly filterForm = new FormGroup({
    collection: new FormControl('', { nonNullable: true }),
    categories: new FormGroup({
      tile: new FormControl(true, { nonNullable: true }),
      porcelain: new FormControl(false, { nonNullable: true }),
      mosaic: new FormControl(false, { nonNullable: true }),
    }),
    price: new FormGroup({
      economy: new FormControl(false, { nonNullable: true }),
      medium: new FormControl(true, { nonNullable: true }),
      premium: new FormControl(false, { nonNullable: true }),
    }),
  });

  private openedAt = 0;

  private get desktopQuery(): MediaQueryList {
    return window.matchMedia('(min-width: 1024px)');
  }

  constructor() {
    this.desktopQuery.addEventListener('change', (e) => this.isDesktop.set(e.matches));
  }

  openSearch(): void {
    this.searchExpanded.set(true);
    this.openedAt = Date.now();
  }

  openFilters(): void {
    this.filtersOpen.set(true);
  }

  closeFilters(): void {
    this.filtersOpen.set(false);
  }

  closeSearch(): void {
    // защита от «дребезга»: случайный повторный клик по той же точке
    // сразу после открытия не должен закрывать поиск
    if (Date.now() - this.openedAt < 300) {
      return;
    }
    this.filtersOpen.set(false);
    this.searchExpanded.set(false);
  }
}
