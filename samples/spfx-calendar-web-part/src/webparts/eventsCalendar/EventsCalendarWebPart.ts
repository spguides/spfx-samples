import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneDropdown
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { spfi, SPFx, SPFI } from '@pnp/sp';

import * as strings from 'EventsCalendarWebPartStrings';
import EventsCalendar from './components/EventsCalendar';
import { IEventsCalendarProps } from './components/IEventsCalendarProps';

export interface IEventsCalendarWebPartProps {
  title: string;
  listName: string;
  timeZone: string;
}

export default class EventsCalendarWebPart extends BaseClientSideWebPart<IEventsCalendarWebPartProps> {
  private _root: Root | undefined;
  private _sp!: SPFI;

  protected async onInit(): Promise<void> {
    await super.onInit();
    // PnPjs v4: one SPFI instance, set up once with the SPFx context
    this._sp = spfi().using(SPFx(this.context));
  }

  public render(): void {
    const element: React.ReactElement<IEventsCalendarProps> = React.createElement(EventsCalendar, {
      sp: this._sp,
      listName: this.properties.listName,
      timeZone: this.properties.timeZone || 'local',
      title: this.properties.title
    });

    if (!this._root) {
      this._root = createRoot(this.domElement); // React 18
    }
    this._root.render(element);
  }

  protected onDispose(): void {
    this._root?.unmount();
    this._root = undefined;
  }

  // The list name reloads data, so wait for Apply instead of reloading on every keystroke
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
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('title', { label: strings.TitleFieldLabel }),
                PropertyPaneTextField('listName', {
                  label: strings.ListNameFieldLabel,
                  description: strings.ListNameFieldDescription
                }),
                PropertyPaneDropdown('timeZone', {
                  label: strings.TimeZoneFieldLabel,
                  options: [
                    { key: 'America/New_York', text: 'Eastern Time' },
                    { key: 'America/Chicago', text: 'Central Time' },
                    { key: 'America/Denver', text: 'Mountain Time' },
                    { key: 'America/Los_Angeles', text: 'Pacific Time' },
                    { key: 'local', text: "Viewer's browser time" }
                  ]
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
