import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  type IPropertyPaneDropdownOption,
  PropertyPaneDropdown
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import ListDropdown from './components/ListDropdown';
import { IListDropdownProps } from './components/IListDropdownProps';
import { IOrderService } from './models/IOrderModels';
import { PnPOrderService } from './services/PnPOrderService';
import { RestOrderService } from './services/RestOrderService';
import { GraphOrderService } from './services/GraphOrderService';

export interface IListDropdownWebPartProps {
  dataSource: 'pnp' | 'rest' | 'graph';
  defaultProductId: string;
}

const METHOD_NAMES: Record<string, string> = {
  pnp: 'PnPjs v4',
  rest: 'SPHttpClient REST',
  graph: 'Microsoft Graph'
};

export default class ListDropdownWebPart extends BaseClientSideWebPart<IListDropdownWebPartProps> {
  private _services: Record<string, IOrderService> = {};
  private _productOptions: IPropertyPaneDropdownOption[] = [];

  protected async onInit(): Promise<void> {
    await super.onInit();
    // Create each service once - never inside render or an event handler
    this._services = {
      pnp: new PnPOrderService(this.context),
      rest: new RestOrderService(this.context),
      graph: new GraphOrderService(this.context)
    };
  }

  public render(): void {
    const source: string = this.properties.dataSource || 'pnp';
    const element: React.ReactElement<IListDropdownProps> = React.createElement(ListDropdown, {
      service: this._services[source],
      methodName: METHOD_NAMES[source],
      defaultProductId: this.properties.defaultProductId ? Number(this.properties.defaultProductId) : undefined
    });
    ReactDom.render(element, this.domElement);
  }

  // Property pane dropdown bound to the same SharePoint list, loaded when the pane opens
  protected async onPropertyPaneConfigurationStart(): Promise<void> {
    if (this._productOptions.length > 0) {
      return;
    }
    this.context.statusRenderer.displayLoadingIndicator(this.domElement, 'products');
    const products = await this._services.pnp.getProducts();
    this._productOptions = products.map(p => ({ key: String(p.id), text: p.title }));
    this.context.statusRenderer.clearLoadingIndicator(this.domElement);
    this.context.propertyPane.refresh();
    this.render();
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
          header: { description: 'Bind a Fluent UI Dropdown to SharePoint list items' },
          groups: [
            {
              groupName: 'Data',
              groupFields: [
                PropertyPaneDropdown('dataSource', {
                  label: 'Data method',
                  options: [
                    { key: 'pnp', text: 'PnPjs v4 (recommended)' },
                    { key: 'rest', text: 'SPHttpClient REST' },
                    { key: 'graph', text: 'Microsoft Graph' }
                  ]
                }),
                PropertyPaneDropdown('defaultProductId', {
                  label: 'Default product',
                  options: this._productOptions,
                  disabled: this._productOptions.length === 0
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
