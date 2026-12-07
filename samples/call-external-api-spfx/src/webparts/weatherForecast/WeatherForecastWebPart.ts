import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'WeatherForecastWebPartStrings';
import WeatherForecast from './components/WeatherForecast';
import { IWeatherForecastProps } from './components/IWeatherForecastProps';
import { WeatherService } from './services/WeatherService';
import { EchoService } from './services/EchoService';
import { SecureApiService } from './services/SecureApiService';

export interface IWeatherForecastWebPartProps {
  latitude: string;
  longitude: string;
  apiBaseUrl: string;
  echoUrl: string;
  secureApiResource: string;
  secureApiUrl: string;
}

export default class WeatherForecastWebPart extends BaseClientSideWebPart<IWeatherForecastWebPartProps> {
  private _root: Root | undefined;

  public render(): void {
    const p = this.properties;
    const element: React.ReactElement<IWeatherForecastProps> = React.createElement(WeatherForecast, {
      latitude: Number(p.latitude),
      longitude: Number(p.longitude),
      weatherService: new WeatherService(this.context.httpClient, p.apiBaseUrl),
      echoService: new EchoService(this.context.httpClient, p.echoUrl),
      secureApi: p.secureApiResource
        ? new SecureApiService(this.context.aadHttpClientFactory, p.secureApiResource)
        : undefined,
      secureApiUrl: p.secureApiUrl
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

  // Re-render only when the property pane is closed or Apply is selected
  protected get disableReactivePropertyChanges(): boolean {
    return true;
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
              groupName: strings.LocationGroupName,
              groupFields: [
                PropertyPaneTextField('latitude', { label: strings.LatitudeFieldLabel }),
                PropertyPaneTextField('longitude', { label: strings.LongitudeFieldLabel }),
                PropertyPaneTextField('apiBaseUrl', { label: strings.ApiBaseUrlFieldLabel }),
                PropertyPaneTextField('echoUrl', { label: strings.EchoUrlFieldLabel })
              ]
            },
            {
              groupName: strings.SecureApiGroupName,
              groupFields: [
                PropertyPaneTextField('secureApiResource', { label: strings.SecureApiResourceFieldLabel }),
                PropertyPaneTextField('secureApiUrl', { label: strings.SecureApiUrlFieldLabel })
              ]
            }
          ]
        }
      ]
    };
  }
}
