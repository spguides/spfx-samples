import { WebPartContext } from '@microsoft/sp-webpart-base';
import { spfi, SPFI, SPFx } from '@pnp/sp';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';

import { LISTS, ORDER_FIELDS, ORDER_SELECT, PAGE_SIZE, MESSAGES, OrderStatus } from './constants';

/** One row of SPGDemo Orders. Empty SharePoint columns come back empty, so they're optional. */
export interface IOrder {
  Id: number;
  Title: string;
  CustomerName?: string;
  Quantity?: number;
  OrderTotal?: number;
  OrderDate?: string;
  OrderStatus?: OrderStatus;
  Paid?: boolean;
}

export class OrdersService {
  private readonly _sp: SPFI;

  constructor(context: WebPartContext) {
    this._sp = spfi().using(SPFx(context));
  }

  /** Newest orders first, PAGE_SIZE at a time, optionally for one status. */
  public async getOrders(status?: OrderStatus): Promise<IOrder[]> {
    let query = this._sp.web.lists
      .getByTitle(LISTS.Orders)
      .items.select(...ORDER_SELECT)
      .orderBy(ORDER_FIELDS.OrderDate, false)
      .top(PAGE_SIZE);

    if (status) {
      query = query.filter(`${ORDER_FIELDS.Status} eq '${status}'`);
    }

    try {
      return await query<IOrder[]>();
    } catch (error) {
      console.error(MESSAGES.LogPrefix, MESSAGES.LoadFailed, error);
      throw error;
    }
  }
}
