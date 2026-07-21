import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  inject,
} from '@angular/core';
import { HeaderStateService } from './header-state.service';
import { Logo } from './logo/logo';
import { NavMenu } from './nav-menu/nav-menu';
import { SearchBar } from './search-bar/search-bar';
import { FilterPanel } from './filter-panel/filter-panel';
import { HeaderActions } from './header-actions/header-actions';
import { Icon } from './icon/icon';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Logo, NavMenu, SearchBar, FilterPanel, HeaderActions, Icon],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(document:keydown.escape)': 'onEscape()',
    '(document:pointerdown)': 'onDocumentPointerDown($event)',
  },
})
export class Header {
  protected readonly state = inject(HeaderStateService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    // на мобильном оверлее блокируем прокрутку страницы
    effect(() => {
      const lock = this.state.searchExpanded() && !this.state.isDesktop();
      document.body.classList.toggle('no-scroll', lock);
    });
  }

  protected onEscape(): void {
    this.state.closeSearch();
  }

  protected onDocumentPointerDown(event: Event): void {
    // клик вне шапки сворачивает поиск и фильтры
    if (this.state.searchExpanded() && !this.host.nativeElement.contains(event.target as Node)) {
      this.state.closeSearch();
    }
  }
}
