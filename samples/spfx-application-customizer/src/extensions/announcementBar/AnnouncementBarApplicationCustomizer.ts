import { Log } from '@microsoft/sp-core-library';
import {
  BaseApplicationCustomizer,
  PlaceholderContent,
  PlaceholderName
} from '@microsoft/sp-application-base';

import * as strings from 'AnnouncementBarApplicationCustomizerStrings';
import styles from './AnnouncementBar.module.scss';

const LOG_SOURCE: string = 'AnnouncementBarApplicationCustomizer';

/** Values come from serve.json (debug), elements.xml (site) or the Tenant Wide Extensions list. */
export interface IAnnouncementBarApplicationCustomizerProperties {
  message: string;
  linkText?: string;
  linkUrl?: string;
  footerText?: string;
}

/** Office clocks shown in the footer (IANA time zone names). */
const OFFICES: { name: string; zone: string }[] = [
  { name: 'New York', zone: 'America/New_York' },
  { name: 'Chicago', zone: 'America/Chicago' },
  { name: 'Los Angeles', zone: 'America/Los_Angeles' }
];

export default class AnnouncementBarApplicationCustomizer
  extends BaseApplicationCustomizer<IAnnouncementBarApplicationCustomizerProperties> {

  private _topPlaceholder: PlaceholderContent | undefined;
  private _bottomPlaceholder: PlaceholderContent | undefined;
  private _clockTimer: number | undefined;

  public onInit(): Promise<void> {
    Log.info(LOG_SOURCE, `Initialized ${strings.Title}`);

    // Placeholders can appear (or be recreated) after onInit, so render whenever they change.
    this.context.placeholderProvider.changedEvent.add(this, this._renderPlaceholders);

    // Modern pages navigate in place: onInit does not run again, but navigatedEvent fires.
    this.context.application.navigatedEvent.add(this, this._onNavigated);

    this._renderPlaceholders();
    return Promise.resolve();
  }

  protected onDispose(): void {
    this._stopClocks();
    super.onDispose();
  }

  private _onNavigated(): void {
    Log.info(LOG_SOURCE, `Navigated to ${this.context.pageContext.site.serverRequestPath}`);
    this._renderPlaceholders();
    this._updateFooterSite();
  }

  private _renderPlaceholders(): void {
    const available: string = this.context.placeholderProvider.placeholderNames
      .map((name) => PlaceholderName[name])
      .join(', ');
    Log.info(LOG_SOURCE, `Available placeholders: ${available}`);

    // ---- Top: announcement bar ----
    if (!this._topPlaceholder) {
      this._topPlaceholder = this.context.placeholderProvider.tryCreateContent(
        PlaceholderName.Top,
        { onDispose: () => { this._topPlaceholder = undefined; } }
      );
      // Never assume a placeholder exists (for example, some pages have no Top/Bottom).
      if (!this._topPlaceholder) {
        Log.warn(LOG_SOURCE, 'The Top placeholder was not found.');
      } else {
        this._topPlaceholder.domElement.appendChild(this._buildHeader());
      }
    }

    // ---- Bottom: footer with office clocks ----
    if (!this._bottomPlaceholder) {
      this._bottomPlaceholder = this.context.placeholderProvider.tryCreateContent(
        PlaceholderName.Bottom,
        { onDispose: () => { this._stopClocks(); this._bottomPlaceholder = undefined; } }
      );
      if (!this._bottomPlaceholder) {
        Log.warn(LOG_SOURCE, 'The Bottom placeholder was not found.');
      } else {
        this._bottomPlaceholder.domElement.appendChild(this._buildFooter());
        this._startClocks();
      }
    }
  }

  private _buildHeader(): HTMLElement {
    const { message, linkText, linkUrl } = this.properties;
    const firstName: string = this.context.pageContext.user.displayName.split(' ')[0];

    const bar: HTMLDivElement = document.createElement('div');
    bar.className = styles.top;
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Site announcement');

    const text: HTMLSpanElement = document.createElement('span');
    text.className = styles.message;
    // textContent (not innerHTML) so property values can't inject markup.
    text.textContent = `Hi ${firstName}, ${message || strings.DefaultMessage}`;
    bar.appendChild(text);

    if (linkText && linkUrl) {
      const link: HTMLAnchorElement = document.createElement('a');
      link.className = styles.link;
      link.href = linkUrl;
      link.textContent = linkText;
      bar.appendChild(link);
    }
    return bar;
  }

  private _buildFooter(): HTMLElement {
    const footer: HTMLDivElement = document.createElement('div');
    footer.className = styles.bottom;

    const site: HTMLSpanElement = document.createElement('span');
    site.className = styles.site;
    footer.appendChild(site);

    const clocks: HTMLSpanElement = document.createElement('span');
    clocks.className = styles.clocks;
    footer.appendChild(clocks);

    this._updateFooterSite(footer);
    return footer;
  }

  private _updateFooterSite(root?: HTMLElement): void {
    const scope: HTMLElement | undefined = root || this._bottomPlaceholder?.domElement;
    const site: Element | null | undefined = scope?.querySelector(`.${styles.site}`);
    if (site) {
      const footerText: string = this.properties.footerText || strings.DefaultFooter;
      site.textContent = `${this.context.pageContext.web.title} | ${footerText}`;
    }
  }

  private _startClocks(): void {
    this._stopClocks();
    const tick = (): void => {
      const clocks: Element | null | undefined =
        this._bottomPlaceholder?.domElement.querySelector(`.${styles.clocks}`);
      if (!clocks) { return; }
      const now: Date = new Date();
      clocks.textContent = OFFICES.map((office) =>
        `${office.name} ${now.toLocaleTimeString('en-US', { timeZone: office.zone, hour: 'numeric', minute: '2-digit' })}`
      ).join('  •  ');
    };
    tick();
    this._clockTimer = window.setInterval(tick, 30000);
  }

  private _stopClocks(): void {
    if (this._clockTimer !== undefined) {
      window.clearInterval(this._clockTimer);
      this._clockTimer = undefined;
    }
  }
}
