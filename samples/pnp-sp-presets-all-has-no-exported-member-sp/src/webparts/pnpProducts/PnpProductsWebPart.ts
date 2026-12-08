import * as React from "react";
import * as ReactDom from "react-dom";
import { Version } from "@microsoft/sp-core-library";
import { type IPropertyPaneConfiguration, PropertyPaneTextField } from "@microsoft/sp-property-pane";
import { BaseClientSideWebPart } from "@microsoft/sp-webpart-base";

import PnpProducts from "./components/PnpProducts";
import { IPnpProductsProps } from "./components/IPnpProductsProps";
import { getSP } from "./pnpjsConfig";
import { ProductService } from "./services/ProductService";

export interface IPnpProductsWebPartProps {
  listTitle: string;
}

export default class PnpProductsWebPart extends BaseClientSideWebPart<IPnpProductsWebPartProps> {
  protected async onInit(): Promise<void> {
    await super.onInit();
    getSP(this.context); // replaces the old sp.setup({ spfxContext: this.context })
  }

  public render(): void {
    const element: React.ReactElement<IPnpProductsProps> = React.createElement(PnpProducts, {
      service: new ProductService(this.properties.listTitle),
      listTitle: this.properties.listTitle
    });
    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse("1.0");
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: "Read a SharePoint list with PnPjs v4" },
          groups: [
            {
              groupName: "Settings",
              groupFields: [PropertyPaneTextField("listTitle", { label: "List title" })]
            }
          ]
        }
      ]
    };
  }
}
