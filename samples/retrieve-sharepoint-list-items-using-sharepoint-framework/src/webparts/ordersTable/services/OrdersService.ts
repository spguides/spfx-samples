import { WebPartContext } from '@microsoft/sp-webpart-base';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { spfi, SPFI, SPFx } from '@pnp/sp';
import { HttpRequestError } from '@pnp/queryable';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import { IOrder, IOrderItem } from '../models/IOrder';

const SELECT: string[] = [
  'Id', 'Title', 'CustomerName', 'Quantity', 'OrderTotal', 'OrderDate',
  'OrderStatus', 'Product/Title', 'SalesRep/Title', 'FieldValuesAsText/OrderDate'
];
// FieldValuesAsText returns each value formatted the way the list shows it (site time zone and locale).
const EXPAND: string[] = ['Product', 'SalesRep', 'FieldValuesAsText'];

export class OrdersService {
  private _sp: SPFI;
  private _context: WebPartContext;

  constructor(context: WebPartContext) {
    this._context = context;
    // One PnPjs instance per web part, wired to the SPFx context (auth + site URL).
    this._sp = spfi().using(SPFx(context));
  }

  // PnPjs v4: newest orders first, only the columns the table needs.
  public async getOrders(listTitle: string, top: number): Promise<IOrder[]> {
    try {
      const items: IOrderItem[] = await this._sp.web.lists
        .getByTitle(listTitle)
        .items.select(...SELECT)
        .expand(...EXPAND)
        .orderBy('OrderDate', false)
        .top(top)();
      return items.map(OrdersService.toOrder);
    } catch (e) {
      const err = e as HttpRequestError;
      throw new Error(err?.isHttpRequestError ? await OrdersService.errorText(err.response) : (e as Error).message);
    }
  }

  // The same query with SPHttpClient and the SharePoint REST API (no extra package).
  public async getOrdersRest(listTitle: string, top: number): Promise<IOrder[]> {
    const list: string = encodeURIComponent(listTitle.replace(/'/g, "''"));
    const url: string = `${this._context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${list}')/items` +
      `?$select=${SELECT.join(',')}&$expand=${EXPAND.join(',')}&$orderby=OrderDate desc&$top=${top}`;

    const response: SPHttpClientResponse = await this._context.spHttpClient.get(url, SPHttpClient.configurations.v1);
    if (!response.ok) {
      throw new Error(await OrdersService.errorText(response));
    }
    const json: { value: IOrderItem[] } = await response.json();
    return json.value.map(OrdersService.toOrder);
  }

  // SharePoint puts the readable message in odata.error.message.value.
  private static async errorText(response: { status: number; json(): Promise<unknown> }): Promise<string> {
    try {
      const body = (await response.json()) as { 'odata.error'?: { message?: { value?: string } } };
      return body['odata.error']?.message?.value || `Request failed with status ${response.status}`;
    } catch {
      return `Request failed with status ${response.status}`;
    }
  }

  private static toOrder(item: IOrderItem): IOrder {
    return {
      id: item.Id,
      orderNumber: item.Title,
      customer: item.CustomerName || '',
      product: item.Product?.Title || '',
      quantity: item.Quantity || 0,
      orderTotal: item.OrderTotal || 0,
      orderDate: item.OrderDate ? new Date(item.OrderDate) : undefined,
      orderDateText: item.FieldValuesAsText?.OrderDate || '',
      status: item.OrderStatus || '',
      salesRep: item.SalesRep?.Title || ''
    };
  }
}
