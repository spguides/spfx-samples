import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Version } from '@microsoft/sp-core-library';
import { type IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';
import {
  PropertyFieldListPicker,
  PropertyFieldListPickerOrderBy
} from '@pnp/spfx-property-controls/lib/PropertyFieldListPicker';
import {
  IPropertyFieldGroupOrPerson,
  PropertyFieldPeoplePicker,
  PrincipalType
} from '@pnp/spfx-property-controls/lib/PropertyFieldPeoplePicker';

import PnpControlsDemo from './components/PnpControlsDemo';
import { IPnpControlsDemoProps } from './components/IPnpControlsDemoProps';

export interface IPnpControlsDemoWebPartProps {
  title: string;
  listId: string;
  defaultOwner: IPropertyFieldGroupOrPerson[];
}

export default class PnpControlsDemoWebPart extends BaseClientSideWebPart<IPnpControlsDemoWebPartProps> {
  private _root: Root | undefined;

  public render(): void {
    const element: React.ReactElement<IPnpControlsDemoProps> = React.createElement(PnpControlsDemo, {
      context: this.context,
      displayMode: this.displayMode,
      title: this.properties.title,
      listId: this.properties.listId,
      defaultOwner: this.properties.defaultOwner,
      updateTitle: (value: string) => { this.properties.title = value; },
      onConfigure: () => { this.context.propertyPane.open(); }
    });

    if (!this._root) {
      this._root = createRoot(this.domElement);
    }
    this._root.render(element);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (currentTheme?.semanticColors) {
      this.domElement.style.setProperty('--bodyText', currentTheme.semanticColors.bodyText || null);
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
      pages: [
        {
          header: { description: 'Pick the orders list and the default follow-up owner.' },
          groups: [
            {
              groupName: 'Data source',
              groupFields: [
                PropertyFieldListPicker('listId', {
                  label: 'Orders list',
                  selectedList: this.properties.listId,
                  includeHidden: false,
                  baseTemplate: 100,
                  orderBy: PropertyFieldListPickerOrderBy.Title,
                  disabled: false,
                  onPropertyChange: this.onPropertyPaneFieldChanged.bind(this),
                  properties: this.properties,
                  context: this.context,
                  deferredValidationTime: 0,
                  key: 'listPickerFieldId'
                }),
                PropertyFieldPeoplePicker('defaultOwner', {
                  label: 'Default follow-up owner',
                  initialData: this.properties.defaultOwner,
                  allowDuplicate: false,
                  multiSelect: false,
                  principalType: [PrincipalType.Users],
                  onPropertyChange: this.onPropertyPaneFieldChanged,
                  context: this.context,
                  properties: this.properties,
                  deferredValidationTime: 0,
                  key: 'peopleFieldId',
                  searchTextLimit: 3
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
