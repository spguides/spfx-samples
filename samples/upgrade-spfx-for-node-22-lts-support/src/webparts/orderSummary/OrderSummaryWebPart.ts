import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'OrderSummaryWebPartStrings';
import OrderSummary from './components/OrderSummary';
import { IOrderSummaryProps } from './components/IOrderSummaryProps';

export interface IOrderSummaryWebPartProps {
  listTitle: string;
}

export default class OrderSummaryWebPart extends BaseClientSideWebPart<IOrderSummaryWebPartProps> {

  private _root: Root | undefined;

  public render(): void {
    const element: React.ReactElement<IOrderSummaryProps> = React.createElement(
      OrderSummary,
      {
        listTitle: this.properties.listTitle || 'SPGDemo Orders',
        siteUrl: this.context.pageContext.web.absoluteUrl,
        spHttpClient: this.context.spHttpClient,
        hasTeamsContext: !!this.context.sdks.microsoftTeams
      }
    );

    if (!this._root) {
      this._root = createRoot(this.domElement);
    }
    this._root.render(element);
  }

  protected onDispose(): void {
    this._root?.unmount();
    this._root = undefined;
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('listTitle', {
                  label: strings.ListTitleFieldLabel
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
