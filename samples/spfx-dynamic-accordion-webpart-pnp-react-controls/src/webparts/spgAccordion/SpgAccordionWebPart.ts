import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneDropdown,
  PropertyPaneToggle,
  PropertyPaneSlider
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { spfi, SPFx } from '@pnp/sp';

import * as strings from 'SpgAccordionWebPartStrings';
import SpgAccordion from './components/SpgAccordion';
import { ISpgAccordionProps } from './components/ISpgAccordionProps';
import { FaqService } from './services/FaqService';

export interface ISpgAccordionWebPartProps {
  heading: string;
  dataSource: string;
  listTitle: string;
  maxItems: number;
  expandFirst: boolean;
}

export default class SpgAccordionWebPart extends BaseClientSideWebPart<ISpgAccordionWebPartProps> {
  private _service!: FaqService;

  protected async onInit(): Promise<void> {
    await super.onInit();
    const sp = spfi().using(SPFx(this.context));
    this._service = new FaqService(sp);
  }

  public render(): void {
    const element: React.ReactElement<ISpgAccordionProps> = React.createElement(SpgAccordion, {
      heading: this.properties.heading,
      dataSource: this.properties.dataSource,
      listTitle: this.properties.listTitle,
      maxItems: this.properties.maxItems,
      expandFirst: this.properties.expandFirst,
      service: this._service
    });
    ReactDom.render(element, this.domElement);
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
          groupFields: [
            PropertyPaneTextField('heading', { label: strings.HeadingFieldLabel }),
            PropertyPaneDropdown('dataSource', {
              label: strings.DataSourceFieldLabel,
              options: [
                { key: 'list', text: 'SharePoint list' },
                { key: 'static', text: 'Static items (hard-coded)' }
              ]
            }),
            PropertyPaneTextField('listTitle', {
              label: strings.ListTitleFieldLabel,
              disabled: this.properties.dataSource !== 'list'
            }),
            PropertyPaneSlider('maxItems', { label: strings.MaxItemsFieldLabel, min: 1, max: 50, step: 1 }),
            PropertyPaneToggle('expandFirst', { label: strings.ExpandFirstFieldLabel, onText: 'Yes', offText: 'No' })
          ]
        }]
      }]
    };
  }
}
