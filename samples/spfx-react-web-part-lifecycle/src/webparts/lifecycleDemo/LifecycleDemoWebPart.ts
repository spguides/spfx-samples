import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { DisplayMode, Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneToggle
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';

import LifecycleDemo from './components/LifecycleDemo';
import { ILifecycleDemoProps } from './components/ILifecycleDemoProps';
import { logEvent } from './lifecycleLog';

export interface ILifecycleDemoWebPartProps {
  title: string;
  useApplyButton: boolean;
}

export default class LifecycleDemoWebPart extends BaseClientSideWebPart<ILifecycleDemoWebPartProps> {
  private _root: Root | undefined;
  private _isDarkTheme: boolean = false;
  private _renderId: number = 0;

  public constructor() {
    super();
    // this.context and this.properties aren't ready yet - do nothing here but log.
    logEvent('WebPart', 'constructor', `context ready: ${!!this.context}`);
  }

  protected async onInit(): Promise<void> {
    logEvent('WebPart', 'onInit start', `site: ${this.context.pageContext.web.title}`);
    // Simulate loading data before the first render (SharePoint shows a spinner meanwhile).
    await new Promise<void>(resolve => setTimeout(resolve, 500));
    logEvent('WebPart', 'onInit done');
  }

  // Tell SharePoint that rendering ends when React says so (renderCompleted), not when render() returns.
  protected get isRenderAsync(): boolean {
    return true;
  }

  public render(): void {
    this._renderId++;
    logEvent('WebPart', 'render', `#${this._renderId}, mode: ${DisplayMode[this.displayMode]}, renderedOnce: ${this.renderedOnce}`);

    const element: React.ReactElement<ILifecycleDemoProps> = React.createElement(LifecycleDemo, {
      title: this.properties.title,
      isDarkTheme: this._isDarkTheme,
      width: this.width,
      renderId: this._renderId,
      onRendered: () => {
        logEvent('WebPart', 'renderCompleted');
        this.renderCompleted();
      }
    });

    if (!this._root) {
      this._root = createRoot(this.domElement); // React 18: one root per web part
    }
    this._root.render(element);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    logEvent('WebPart', 'onThemeChanged', currentTheme?.isInverted ? 'dark theme' : 'light theme');
    if (!currentTheme) {
      return;
    }
    this._isDarkTheme = !!currentTheme.isInverted;
    // Don't call render() here - SharePoint calls it when needed.
  }

  protected onDisplayModeChanged(oldDisplayMode: DisplayMode): void {
    logEvent('WebPart', 'onDisplayModeChanged', `${DisplayMode[oldDisplayMode]} -> ${DisplayMode[this.displayMode]}`);
    super.onDisplayModeChanged(oldDisplayMode); // base implementation calls render()
  }

  protected onAfterResize(newWidth: number): void {
    logEvent('WebPart', 'onAfterResize', `${newWidth}px`);
    this.render(); // show the new width in the panel
  }

  // Reactive (default) vs non-reactive property pane: the toggle decides.
  protected get disableReactivePropertyChanges(): boolean {
    return !!this.properties?.useApplyButton;
  }

  protected onPropertyPaneConfigurationStart(): void {
    logEvent('WebPart', 'onPropertyPaneConfigurationStart');
  }

  protected onPropertyPaneFieldChanged(propertyPath: string, oldValue: unknown, newValue: unknown): void {
    logEvent('WebPart', 'onPropertyPaneFieldChanged', `${propertyPath}: "${oldValue}" -> "${newValue}"`);
    super.onPropertyPaneFieldChanged(propertyPath, oldValue, newValue);
  }

  protected onAfterPropertyPaneChangesApplied(): void {
    logEvent('WebPart', 'onAfterPropertyPaneChangesApplied');
  }

  protected onPropertyPaneConfigurationComplete(): void {
    logEvent('WebPart', 'onPropertyPaneConfigurationComplete');
  }

  protected onBeforeSerialize(): void {
    logEvent('WebPart', 'onBeforeSerialize');
  }

  protected onDispose(): void {
    logEvent('WebPart', 'onDispose', 'unmounting the React root');
    this._root?.unmount(); // runs the useEffect cleanup in the component
    this._root = undefined;
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: 'Change a value and watch the lifecycle log.' },
          groups: [
            {
              groupName: 'Lifecycle demo',
              groupFields: [
                PropertyPaneTextField('title', { label: 'Panel title' }),
                PropertyPaneToggle('useApplyButton', {
                  label: 'Property pane mode',
                  onText: 'Non-reactive (Apply button)',
                  offText: 'Reactive (instant)'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
