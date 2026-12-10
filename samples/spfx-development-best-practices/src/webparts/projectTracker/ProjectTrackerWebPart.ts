import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Log, Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';

import * as strings from 'ProjectTrackerWebPartStrings';
import ProjectTracker from './components/ProjectTracker';
import { IProjectTrackerProps } from './components/IProjectTrackerProps';
import { IProjectTask } from './models/IProjectTask';
import { ProjectTaskService } from './services/ProjectTaskService';

const LOG_SOURCE: string = 'ProjectTrackerWebPart';

export interface IProjectTrackerWebPartProps {
  listTitle: string;
  maxItems: string;
}

export default class ProjectTrackerWebPart extends BaseClientSideWebPart<IProjectTrackerWebPartProps> {
  private _root: Root | undefined;
  private _service!: ProjectTaskService;
  private _tasks: IProjectTask[] = [];
  private _errorMessage: string | undefined;
  private _isDarkTheme: boolean = false;

  protected async onInit(): Promise<void> {
    await super.onInit();
    this._service = new ProjectTaskService(this.context);
    Log.verbose(LOG_SOURCE, `onInit, list: ${this.properties.listTitle}`);
    await this._loadTasks();
  }

  public render(): void {
    const element: React.ReactElement<IProjectTrackerProps> = React.createElement(ProjectTracker, {
      listTitle: this.properties.listTitle,
      tasks: this._tasks,
      errorMessage: this._errorMessage,
      isDarkTheme: this._isDarkTheme
    });

    if (!this._root) {
      this._root = createRoot(this.domElement);
    }
    this._root.render(element);
  }

  private async _loadTasks(): Promise<void> {
    try {
      this._tasks = await this._service.getTasks(this.properties.listTitle, parseInt(this.properties.maxItems, 10) || 100);
      this._errorMessage = undefined;
    } catch (error) {
      this._tasks = [];
      this._errorMessage = (error as Error).message;
    }
  }

  private async _validateListTitle(value: string): Promise<string> {
    if (!value || value.trim().length === 0) {
      return strings.ListTitleRequired;
    }
    return (await this._service.listExists(value.trim())) ? '' : strings.ListNotFound;
  }

  private _validateMaxItems(value: string): string {
    const n: number = Number(value);
    return Number.isInteger(n) && n >= 1 && n <= 500 ? '' : strings.MaxItemsRange;
  }

  protected async onPropertyPaneFieldChanged(propertyPath: string, oldValue: unknown, newValue: unknown): Promise<void> {
    if ((propertyPath === 'listTitle' || propertyPath === 'maxItems') && oldValue !== newValue) {
      await this._loadTasks();
      this.render();
    }
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (!currentTheme) {
      return;
    }
    this._isDarkTheme = !!currentTheme.isInverted;
    const { semanticColors, palette } = currentTheme;
    if (semanticColors) {
      this.domElement.style.setProperty('--bodyText', semanticColors.bodyText || null);
    }
    if (palette) {
      this.domElement.style.setProperty('--themePrimary', palette.themePrimary || null);
      this.domElement.style.setProperty('--neutralLight', palette.neutralLight || null);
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
          header: { description: strings.PropertyPaneDescription },
          groups: [
            {
              groupName: strings.DataGroupName,
              groupFields: [
                PropertyPaneTextField('listTitle', {
                  label: strings.ListTitleFieldLabel,
                  onGetErrorMessage: this._validateListTitle.bind(this),
                  deferredValidationTime: 500
                }),
                PropertyPaneTextField('maxItems', {
                  label: strings.MaxItemsFieldLabel,
                  onGetErrorMessage: this._validateMaxItems.bind(this)
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
