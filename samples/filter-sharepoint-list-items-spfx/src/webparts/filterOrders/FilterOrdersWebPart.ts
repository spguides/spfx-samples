import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { type IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'FilterOrdersWebPartStrings';
import FilterOrders from './components/FilterOrders';
import { IFilterOrdersProps } from './components/IFilterOrdersProps';
import { OrdersFilterService } from './services/OrdersFilterService';

export interface IFilterOrdersWebPartProps {
  listTitle: string;
}

export default class FilterOrdersWebPart extends BaseClientSideWebPart<IFilterOrdersWebPartProps> {
  private _service!: OrdersFilterService; // set in onInit

  protected async onInit(): Promise<void> {
    await super.onInit();
    this._service = new OrdersFilterService(this.context, this.properties.listTitle);
  }

  public render(): void {
    const element: React.ReactElement<IFilterOrdersProps> = React.createElement(FilterOrders, {
      service: this._service,
      listTitle: this.properties.listTitle,
      userDisplayName: this.context.pageContext.user.displayName
    });
    ReactDom.render(element, this.domElement);
  }

  // A new list title needs a new service instance.
  protected onPropertyPaneFieldChanged(propertyPath: string, oldValue: unknown, newValue: unknown): void {
    if (propertyPath === 'listTitle' && oldValue !== newValue) {
      this._service = new OrdersFilterService(this.context, String(newValue));
    }
    super.onPropertyPaneFieldChanged(propertyPath, oldValue, newValue);
  }

  protected get disableReactivePropertyChanges(): boolean {
    return true; // adds an Apply button to the property pane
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
        header: { description: strings.PropertyPaneDescription },
        groups: [{
          groupName: strings.BasicGroupName,
          groupFields: [PropertyPaneTextField('listTitle', { label: strings.ListTitleFieldLabel })]
        }]
      }]
    };
  }
}
