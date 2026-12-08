import { WebPartContext } from '@microsoft/sp-webpart-base';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { spfi, SPFI, SPFx } from '@pnp/sp';
import { HttpRequestError } from '@pnp/queryable';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import '@pnp/sp/site-users/web';
import { IOrder, IOrderItem, QueryVia } from '../models/IOrder';

const SELECT: string[] = ['Id', 'Title', 'CustomerName', 'OrderTotal', 'OrderDate', 'OrderStatus',
  'SalesRep/Title', 'FieldValuesAsText/OrderDate'];
const EXPAND: string[] = ['SalesRep', 'FieldValuesAsText'];

// One row of renderListDataAsStream: values come back as display text.
interface IStreamRow {
  ID: string;
  Title: string;
  CustomerName?: string;
  'OrderTotal.'?: string; // raw number as text
  OrderDate?: string;
  OrderStatus?: string;
  SalesRep?: { title: string }[] | '';
}

export class OrdersFilterService {
  private _sp: SPFI;
  private _context: WebPartContext;
  private _listTitle: string;

  constructor(context: WebPartContext, listTitle: string) {
    this._context = context;
    this._listTitle = listTitle;
    this._sp = spfi().using(SPFx(context)); // create once, reuse for every query
  }

  // Methods 1-4: send an OData $filter with PnPjs or with SPHttpClient.
  public async getOrders(filter: string, via: QueryVia, top: number = 500): Promise<IOrder[]> {
    return via === 'pnp' ? this._getWithPnP(filter, top) : this._getWithRest(filter, top);
  }

  private async _getWithPnP(filter: string, top: number): Promise<IOrder[]> {
    try {
      let query = this._sp.web.lists.getByTitle(this._listTitle).items
        .select(...SELECT)
        .expand(...EXPAND)
        .orderBy('OrderDate', false)
        .top(top);
      if (filter) {
        query = query.filter(filter);
      }
      const items: IOrderItem[] = await query();
      return items.map(OrdersFilterService._toOrder);
    } catch (e) {
      const err = e as HttpRequestError;
      throw new Error(err?.isHttpRequestError ? await OrdersFilterService._errorText(err.response) : (e as Error).message);
    }
  }

  private async _getWithRest(filter: string, top: number): Promise<IOrder[]> {
    const list: string = encodeURIComponent(this._listTitle.replace(/'/g, "''"));
    let url: string = `${this._context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${list}')/items` +
      `?$select=${SELECT.join(',')}&$expand=${EXPAND.join(',')}&$orderby=OrderDate desc&$top=${top}`;
    if (filter) {
      url += `&$filter=${encodeURIComponent(filter)}`;
    }
    const response: SPHttpClientResponse = await this._context.spHttpClient.get(url, SPHttpClient.configurations.v1);
    if (!response.ok) {
      throw new Error(await OrdersFilterService._errorText(response));
    }
    const json: { value: IOrderItem[] } = await response.json();
    return json.value.map(OrdersFilterService._toOrder);
  }

  // Method 3: the signed-in user's ID on this site (the REST API has no "current user" filter).
  public async getCurrentUserId(): Promise<number> {
    const user = await this._sp.web.currentUser.select('Id')();
    return user.Id;
  }

  // Method 5: CAML through renderListDataAsStream (works on large lists with an indexed column).
  public async getOrdersCaml(viewXml: string): Promise<IOrder[]> {
    const result = await this._sp.web.lists.getByTitle(this._listTitle).renderListDataAsStream({ ViewXml: viewXml });
    return (result.Row as IStreamRow[]).map(row => ({
      id: Number(row.ID),
      orderNumber: row.Title,
      customer: row.CustomerName || '',
      orderTotal: Number(row['OrderTotal.'] || 0),
      orderDateUtc: '',
      orderDateText: row.OrderDate || '',
      status: row.OrderStatus || '',
      salesRep: Array.isArray(row.SalesRep) && row.SalesRep.length ? row.SalesRep[0].title : ''
    }));
  }

  private static async _errorText(response: { status: number; json(): Promise<unknown> }): Promise<string> {
    try {
      const body = (await response.json()) as { 'odata.error'?: { message?: { value?: string } } };
      return body['odata.error']?.message?.value || `Request failed with status ${response.status}`;
    } catch {
      return `Request failed with status ${response.status}`;
    }
  }

  private static _toOrder(item: IOrderItem): IOrder {
    return {
      id: item.Id,
      orderNumber: item.Title,
      customer: item.CustomerName || '',
      orderTotal: item.OrderTotal || 0,
      orderDateUtc: item.OrderDate || '',
      orderDateText: item.FieldValuesAsText?.OrderDate || '',
      status: item.OrderStatus || '',
      salesRep: item.SalesRep?.Title || ''
    };
  }
}
