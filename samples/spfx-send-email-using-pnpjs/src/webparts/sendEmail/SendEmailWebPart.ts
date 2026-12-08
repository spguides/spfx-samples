import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { type IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'SendEmailWebPartStrings';
import SendEmail from './components/SendEmail';
import { ISendEmailProps } from './components/ISendEmailProps';
import { EmailService } from './services/EmailService';

export interface ISendEmailWebPartProps {
  subjectPrefix: string;
}

export default class SendEmailWebPart extends BaseClientSideWebPart<ISendEmailWebPartProps> {
  private _service!: EmailService;

  protected async onInit(): Promise<void> {
    await super.onInit();
    this._service = new EmailService(this.context);
  }

  public render(): void {
    const element: React.ReactElement<ISendEmailProps> = React.createElement(SendEmail, {
      service: this._service,
      currentUserEmail: this.context.pageContext.user.email,
      subjectPrefix: this.properties.subjectPrefix || 'SPGDemo'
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
            PropertyPaneTextField('subjectPrefix', { label: strings.SubjectPrefixFieldLabel })
          ]
        }]
      }]
    };
  }
}
