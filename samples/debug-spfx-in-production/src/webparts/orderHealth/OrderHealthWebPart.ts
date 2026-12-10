import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Log, Version } from '@microsoft/sp-core-library';
import { type IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import OrderHealth from './components/OrderHealth';
import { IOrderHealthProps } from './components/IOrderHealthProps';
import { getOrders, checkOrders, IOrderHealth } from './services/OrderHealthService';

const LOG_SOURCE: string = 'OrderHealthWebPart';

export interface IOrderHealthWebPartProps {
  listTitle: string;
}

export default class OrderHealthWebPart extends BaseClientSideWebPart<IOrderHealthWebPartProps> {
  private _root: Root | undefined;
  private _health: IOrderHealth | undefined;
  private _error: string | undefined;

  protected async onInit(): Promise<void> {
    await super.onInit();
    Log.verbose(LOG_SOURCE, `onInit, list: ${this.properties.listTitle}`, this.context.serviceScope);
    await this._loadHealth();
  }

  public render(): void {
    const element: React.ReactElement<IOrderHealthProps> = React.createElement(OrderHealth, {
      listTitle: this.properties.listTitle,
      health: this._health,
      errorMessage: this._error
    });

    if (!this._root) {
      this._root = createRoot(this.domElement);
    }
    this._root.render(element);
  }

  private async _loadHealth(): Promise<void> {
    try {
      const orders = await getOrders(this.context, this.properties.listTitle);
      this._health = checkOrders(orders, this.context);
      this._error = undefined;
    } catch (err) {
      this._health = undefined;
      this._error = (err as Error).message;
    }
  }

  protected async onPropertyPaneFieldChanged(propertyPath: string): Promise<void> {
    if (propertyPath === 'listTitle') {
      await this._loadHealth();
      this.render();
    }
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
      pages: [{
        groups: [{
          groupName: 'Data',
          groupFields: [PropertyPaneTextField('listTitle', { label: 'List title' })]
        }]
      }]
    };
  }
}
