import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneChoiceGroup,
  PropertyPaneSlider
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';
import { MSGraphClientV3 } from '@microsoft/sp-http';
import { graphfi, SPFx } from '@pnp/graph';

import * as strings from 'GraphProfileWebPartStrings';
import GraphProfile from './components/GraphProfile';
import { IGraphProfileProps } from './components/IGraphProfileProps';
import { GraphService } from './services/GraphService';
import { ProfileSource } from './models/IGraphData';

export interface IGraphProfileWebPartProps {
  profileSource: ProfileSource;
  listCount: number;
}

export default class GraphProfileWebPart extends BaseClientSideWebPart<IGraphProfileWebPartProps> {
  private _service!: GraphService; // set in onInit, before the first render

  protected async onInit(): Promise<void> {
    await super.onInit();

    // One Graph client for the life of the web part (version '3' = MSGraphClientV3)
    const client: MSGraphClientV3 = await this.context.msGraphClientFactory.getClient('3');

    // PnPjs alternative, same SPFx sign-in under the hood
    const graph = graphfi().using(SPFx(this.context));

    // Graph site id = "{hostname},{site collection id},{web id}" - built from pageContext, no extra call
    const hostname = new URL(this.context.pageContext.site.absoluteUrl).hostname;
    const siteId = `${hostname},${this.context.pageContext.site.id.toString()},${this.context.pageContext.web.id.toString()}`;

    this._service = new GraphService(client, graph, siteId);
  }

  public render(): void {
    const element: React.ReactElement<IGraphProfileProps> = React.createElement(GraphProfile, {
      service: this._service,
      profileSource: this.properties.profileSource || 'msgraph',
      listCount: this.properties.listCount || 8
    });

    ReactDom.render(element, this.domElement);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (!currentTheme) {
      return;
    }
    const { semanticColors } = currentTheme;
    if (semanticColors) {
      this.domElement.style.setProperty('--bodyText', semanticColors.bodyText || null);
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
                PropertyPaneChoiceGroup('profileSource', {
                  label: strings.ProfileSourceLabel,
                  options: [
                    { key: 'msgraph', text: 'MSGraphClientV3' },
                    { key: 'pnp', text: 'PnPjs (@pnp/graph)' }
                  ]
                }),
                PropertyPaneSlider('listCount', {
                  label: strings.ListCountLabel,
                  min: 3,
                  max: 20,
                  step: 1
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
