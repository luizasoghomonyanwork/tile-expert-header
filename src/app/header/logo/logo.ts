import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="logo" href="/" aria-label="Tile.Expert — на главную">
      <img class="logo__img" src="assets/logo-white.png" alt="TILE.EXPERT" />
    </a>
  `,
  styles: `
    .logo {
      display: inline-flex;
      align-items: center;
      text-decoration: none;
    }

    .logo__img {
      height: 22px;
      width: auto;
      display: block;
    }

    @media (max-width: 1023px) {
      .logo__img {
        height: 18px;
      }
    }
  `,
})
export class Logo {}
