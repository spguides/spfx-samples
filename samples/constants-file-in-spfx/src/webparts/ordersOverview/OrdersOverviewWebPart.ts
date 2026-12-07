import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  type IPropertyPaneDropdownOption,
  PropertyPaneTextField,
  PropertyPaneDropdown
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'OrdersOverviewWebPartStrings';
import OrdersOverview from './components/OrdersOverview';
import { IOrdersOverviewProps } from './components/IOrdersOverviewProps';
import { OrdersService } from '../../common/OrdersService';
import { ORDER_STATUSES, OrderStatus } from '../../common/constants';

export interface IOrdersOverviewWebPartProps {
  heading: string;
  status: OrderStatus | '';
}

export default class OrdersOverviewWebPart extends BaseClientSideWebPart<IOrdersOverviewWebPartProps> {
  private _root: Root | undefined;
  private _service!: OrdersService;

  protected async onInit(): Promise<void> {
    await super.onInit();
    this._service = new OrdersService(this.context);
  }

  public render(): void {
    const element: React.ReactElement<IOrdersOverviewProps> = React.createElement(OrdersOverview, {
      heading: this.properties.heading,
      status: this.properties.status,
      service: this._service
    });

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
    const statusOptions: IPropertyPaneDropdownOption[] = [
      { key: '', text: strings.AllStatuses },
      ...ORDER_STATUSES.map(s => ({ key: s, text: s }))
    ];

    return {
      pages: [
        {
          header: { description: strings.PropertyPaneDescription },
          groups: [
            {
              groupName: strings.DisplayGroupName,
              groupFields: [
                PropertyPaneTextField('heading', { label: strings.HeadingFieldLabel }),
                PropertyPaneDropdown('status', { label: strings.StatusFieldLabel, options: statusOptions })
              ]
            }
          ]
        }
      ]
    };
  }
}
