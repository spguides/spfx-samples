import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Version } from '@microsoft/sp-core-library';
import { type IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'EquipmentRequestWebPartStrings';
import EquipmentRequest from './components/EquipmentRequest';
import { IEquipmentRequestProps } from './components/IEquipmentRequestProps';
import { HardwareRequestService } from '../../common/HardwareRequestService';

export interface IEquipmentRequestWebPartProps {
  listTitle: string;
}

export default class EquipmentRequestWebPart extends BaseClientSideWebPart<IEquipmentRequestWebPartProps> {
  private _root: Root | undefined;
  private _service!: HardwareRequestService;

  protected async onInit(): Promise<void> {
    await super.onInit();
    this._service = new HardwareRequestService(this.context, this.properties.listTitle);
  }

  public render(): void {
    const element: React.ReactElement<IEquipmentRequestProps> = React.createElement(EquipmentRequest, {
      service: this._service,
      listTitle: this.properties.listTitle
    });

    // React 18: create the root once, then render into it.
    if (!this._root) {
      this._root = createRoot(this.domElement);
    }
    this._root.render(element);
  }

  protected onPropertyPaneFieldChanged(propertyPath: string, oldValue: unknown, newValue: unknown): void {
    if (propertyPath === 'listTitle' && newValue !== oldValue) {
      this._service = new HardwareRequestService(this.context, String(newValue));
    }
    super.onPropertyPaneFieldChanged(propertyPath, oldValue, newValue);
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
        header: { description: strings.PropertyPaneDescription },
        groups: [{
          groupName: strings.BasicGroupName,
          groupFields: [
            PropertyPaneTextField('listTitle', { label: strings.ListTitleFieldLabel })
          ]
        }]
      }]
    };
  }
}
