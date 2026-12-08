import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { WebPartContext } from '@microsoft/sp-webpart-base';
import { IOrder, IOrderService, IProduct, ORDERS_LIST, PRODUCTS_LIST } from '../models/IOrderModels';

// Method 2: SPHttpClient + SharePoint REST API (no extra packages)
export class RestOrderService implements IOrderService {
  constructor(private _context: WebPartContext) { }

  private async _get(path: string): Promise<any> { // eslint-disable-line @typescript-eslint/no-explicit-any
    const url: string = `${this._context.pageContext.web.absoluteUrl}/_api/${path}`;
    const response: SPHttpClientResponse = await this._context.spHttpClient.get(url, SPHttpClient.configurations.v1);
    if (!response.ok) {
      throw new Error(`SharePoint returned ${response.status}: ${await response.text()}`);
    }
    return response.json();
  }

  public async getProducts(): Promise<IProduct[]> {
    const data = await this._get(`web/lists/getbytitle('${PRODUCTS_LIST}')/items?$select=Id,Title&$orderby=Title`);
    return data.value.map((i: { Id: number; Title: string }) => ({ id: i.Id, title: i.Title }));
  }

  public async getStatusChoices(): Promise<string[]> {
    const data = await this._get(`web/lists/getbytitle('${ORDERS_LIST}')/fields/getbyinternalnameortitle('OrderStatus')?$select=Choices`);
    return data.Choices;
  }

  public async getOrders(productId: number, status?: string): Promise<IOrder[]> {
    let filter: string = `ProductId eq ${productId}`;
    if (status) {
      filter += ` and OrderStatus eq '${status}'`;
    }
    const data = await this._get(`web/lists/getbytitle('${ORDERS_LIST}')/items` +
      `?$select=Id,Title,CustomerName,Quantity,OrderTotal,OrderDate,OrderStatus,Paid` +
      `&$filter=${encodeURIComponent(filter)}&$orderby=Title&$top=500`);
    return data.value.map((i: any) => ({ // eslint-disable-line @typescript-eslint/no-explicit-any
      id: i.Id,
      title: i.Title,
      customerName: i.CustomerName || '',
      quantity: i.Quantity ?? undefined,
      orderTotal: i.OrderTotal ?? undefined,
      orderDate: i.OrderDate ?? undefined,
      orderStatus: i.OrderStatus || '',
      paid: !!i.Paid
    }));
  }
}
