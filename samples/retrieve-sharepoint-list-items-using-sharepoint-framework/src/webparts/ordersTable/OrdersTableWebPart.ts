import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneSlider,
  PropertyPaneToggle
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';

import * as strings from 'OrdersTableWebPartStrings';
import OrdersTable from './components/OrdersTable';
import { IOrdersTableProps } from './components/IOrdersTableProps';
import { OrdersService } from './services/OrdersService';

export interface IOrdersTableWebPartProps {
  listTitle: string;
  itemLimit: number;
  useRest: boolean;
}

export default class OrdersTableWebPart extends BaseClientSideWebPart<IOrdersTableWebPartProps> {
  private _service!: OrdersService;

  protected async onInit(): Promise<void> {
    await super.onInit();
    this._service = new OrdersService(this.context);
  }

  public render(): void {
    const element: React.ReactElement<IOrdersTableProps> = React.createElement(OrdersTable, {
      listTitle: this.properties.listTitle || 'SPGDemo Orders',
      itemLimit: this.properties.itemLimit || 100,
      useRest: !!this.properties.useRest,
      service: this._service
    });
    ReactDom.render(element, this.domElement);
  }

  // Show an Apply button so the list doesn't reload on every keystroke in the list title box.
  protected get disableReactivePropertyChanges(): boolean {
    return true;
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
      pages: [
        {
          header: { description: strings.PropertyPaneDescription },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('listTitle', {
                  label: strings.ListTitleFieldLabel,
                  description: 'Display name of a list on this site'
                }),
                PropertyPaneSlider('itemLimit', {
                  label: strings.ItemLimitFieldLabel,
                  min: 10,
                  max: 500,
                  step: 10
                }),
                PropertyPaneToggle('useRest', {
                  label: strings.UseRestFieldLabel,
                  onText: 'SPHttpClient (REST API)',
                  offText: 'PnPjs'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
