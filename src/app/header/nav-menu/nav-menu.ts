import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon } from '../icon/icon';

interface NavItem {
  icon: string;
  label: string;
}

@Component({
  selector: 'app-nav-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <nav class="nav" aria-label="Основное меню">
      @for (item of items; track item.label) {
        <a class="nav__item" href="#" (click)="$event.preventDefault()">
          <app-icon class="nav__icon" [name]="item.icon" />
          <span>{{ item.label }}</span>
        </a>
      }
    </nav>
  `,
  styles: `
    .nav {
      display: flex;
      align-items: center;
      gap: 4px;
      white-space: nowrap;
    }

    .nav__item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 10px;
      border-radius: var(--radius);
      color: var(--c-white);
      font-size: 14px;
      text-decoration: none;
      transition: background var(--transition);

      &:hover {
        background: rgba(255, 255, 255, 0.14);
        text-decoration: none;
      }
    }

    .nav__icon {
      width: 18px;
      height: 18px;
      opacity: 0.9;
    }
  `,
})
export class NavMenu {
  protected readonly items: NavItem[] = [
    { icon: 'grid', label: 'Коллекции' },
    { icon: 'tag', label: 'Бренды' },
    { icon: 'star', label: 'Новинки' },
    { icon: 'percent', label: 'Распродажа' },
    { icon: 'truck', label: 'Доставка' },
    { icon: 'phone', label: 'Контакты' },
  ];
}
