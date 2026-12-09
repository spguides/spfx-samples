import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Version } from '@microsoft/sp-core-library';
import { type IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import OrderSummary from './components/OrderSummary';
import { IOrderSummaryProps } from './components/IOrderSummaryProps';
import { getOrders, summarizeOrders, IOrderSummary } from './services/OrderService';

export interface IOrderSummaryWebPartProps {
  listTitle: string;
}

export default class OrderSummaryWebPart extends BaseClientSideWebPart<IOrderSummaryWebPartProps> {
  private _root: Root | undefined;
  private _summary: IOrderSummary | undefined;
  private _error: string | undefined;

  protected async onInit(): Promise<void> {
    await super.onInit();
    await this._loadSummary();
  }

  public render(): void {
    const element: React.ReactElement<IOrderSummaryProps> = React.createElement(OrderSummary, {
      listTitle: this.properties.listTitle,
      summary: this._summary,
      errorMessage: this._error
    });

    if (!this._root) {
      this._root = createRoot(this.domElement);
    }
    this._root.render(element);
  }

  private async _loadSummary(): Promise<void> {
    try {
      const orders = await getOrders(this.context, this.properties.listTitle);
      this._summary = summarizeOrders(orders);
      this._error = undefined;
    } catch (err) {
      this._summary = undefined;
      this._error = (err as Error).message;
    }
  }

  protected async onPropertyPaneFieldChanged(propertyPath: string): Promise<void> {
    if (propertyPath === 'listTitle') {
      await this._loadSummary();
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
