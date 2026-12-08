import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { type IPropertyPaneConfiguration, PropertyPaneToggle } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';

import CurrentUser from './components/CurrentUser';
import { ICurrentUserProps } from './components/ICurrentUserProps';
import { CurrentUserService } from './services/CurrentUserService';

export interface ICurrentUserWebPartProps {
  showGraph: boolean;
}

export default class CurrentUserWebPart extends BaseClientSideWebPart<ICurrentUserWebPartProps> {
  private _service!: CurrentUserService;

  protected async onInit(): Promise<void> {
    await super.onInit();
    // Create the service once; it reuses this.context for every call
    this._service = new CurrentUserService(this.context);
  }

  public render(): void {
    const element: React.ReactElement<ICurrentUserProps> = React.createElement(CurrentUser, {
      service: this._service,
      showGraph: this.properties.showGraph
    });
    ReactDom.render(element, this.domElement);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (currentTheme?.semanticColors) {
      this.domElement.style.setProperty('--bodyText', currentTheme.semanticColors.bodyText || null);
    }
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [{
        header: { description: 'Current user details' },
        groups: [{
          groupName: 'Data sources',
          groupFields: [
            PropertyPaneToggle('showGraph', {
              label: 'Load job title and photo from Microsoft Graph',
              onText: 'On',
              offText: 'Off'
            })
          ]
        }]
      }]
    };
  }
}
