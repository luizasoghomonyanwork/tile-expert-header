import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-header-actions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <div class="actions">
      <button class="actions__btn" type="button" aria-label="Избранное">
        <app-icon name="heart" />
        <span class="actions__badge">3</span>
      </button>
      <button class="actions__btn" type="button" aria-label="Корзина">
        <app-icon name="cart" />
      </button>
      <button class="actions__avatar" type="button" aria-label="Профиль">
        <img src="assets/avatar.png" alt="" />
      </button>
    </div>
  `,
  styles: `
    .actions {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .actions__btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 40px;
      border-radius: var(--radius);
      color: var(--c-white);
      transition: background var(--transition);

      &:hover {
        background: rgba(255, 255, 255, 0.14);
      }
    }

    .actions__badge {
      position: absolute;
      top: 3px;
      right: 6px;
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
      border-radius: 8px;
      background: var(--c-red);
      color: var(--c-white);
      font-size: 10px;
      font-weight: 700;
      line-height: 16px;
      text-align: center;
    }

    .actions__avatar {
      width: 36px;
      height: 36px;
      margin-left: 6px;
      border-radius: 50%;
      overflow: hidden;
      border: 2px solid rgba(255, 255, 255, 0.6);
      flex: 0 0 auto;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
    }

    @media (max-width: 1023px) {
      .actions__avatar {
        display: none;
      }
      .actions__btn {
        width: 40px;
      }
    }
  `,
})
export class HeaderActions {}
