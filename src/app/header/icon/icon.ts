import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Набор stroke-иконок 24×24, отрисованных инлайн — без внешних библиотек. */
const ICONS: Record<string, string> = {
  search:
    'M10.5 3.5a7 7 0 1 0 0 14 7 7 0 1 0 0-14M15.8 15.8 21 21',
  heart:
    'M12 20.5C7 16 3.5 12.8 3.5 9.2A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.5 2.8c0 3.6-3.5 6.8-8.5 11.3Z',
  cart:
    'M3 4h2l2.5 11.5h11L21 7H6M9.4 19.3a.9.9 0 1 0 .001 0M17.6 19.3a.9.9 0 1 0 .001 0',
  burger: 'M4 6h16M4 12h16M4 18h16',
  close: 'M5 5l14 14M19 5 5 19',
  'arrow-left': 'M20 12H4m6-6-6 6 6 6',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7.6v.6m0 3.2v5',
  grid: 'M4 4h6.5v6.5H4ZM13.5 4H20v6.5h-6.5ZM4 13.5h6.5V20H4ZM13.5 13.5H20V20h-6.5Z',
  tag: 'M3.5 3.5H11L20.5 13 13 20.5 3.5 11ZM8 7.6a.5.5 0 1 0 .001 0',
  star: 'M12 3.5 14.7 9l5.8.8-4.3 4.2 1.1 6L12 17.2 6.7 20l1.1-6L3.5 9.8 9.3 9Z',
  percent: 'M5 19 19 5M7 4.7a2.3 2.3 0 1 0 .001 0M17 14.7a2.3 2.3 0 1 0 .001 0',
  truck:
    'M2.5 5.5h12V16h-12ZM14.5 9h4l3 3.5V16h-7M6.5 18.2a1.4 1.4 0 1 0 .001 0M17.5 18.2a1.4 1.4 0 1 0 .001 0',
  phone:
    'M6.3 3.5c-1 0-1.8.9-1.8 1.9C4.5 12.9 11.1 19.5 18.6 19.5c1 0 1.9-.8 1.9-1.8V15l-4-1.5-1.7 1.7c-2.3-1.2-4.7-3.6-5.9-5.9L10.6 7.5 9.2 3.5Z',
};

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path [attr.d]="path()" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      width: 24px;
      height: 24px;
      flex: 0 0 auto;
    }
    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class Icon {
  readonly name = input.required<string>();
  protected readonly path = computed(() => ICONS[this.name()] ?? '');
}
