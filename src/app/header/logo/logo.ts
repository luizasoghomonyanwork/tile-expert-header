import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="logo" href="/" aria-label="Tile.Expert — на главную">
      <img class="logo__decor" src="assets/decor-small.png" alt="" />
      <img class="logo__img" src="assets/logo-white.png" alt="TILE.EXPERT" />
    </a>
  `,
  styles: `
    .logo {
      position: relative;
      display: inline-flex;
      align-items: center;
      text-decoration: none;
    }

    .logo__img {
      height: 22px;
      width: auto;
      display: block;
    }

    /* новогодний декор из макета — «гирлянда» над логотипом */
    .logo__decor {
      position: absolute;
      top: -13px;
      right: -20px;
      width: 34px;
      height: auto;
      pointer-events: none;
      transform: rotate(6deg);
    }

    @media (max-width: 1023px) {
      .logo__img {
        height: 18px;
      }
      .logo__decor {
        width: 28px;
        top: -11px;
        right: -16px;
      }
    }
  `,
})
export class Logo {}
