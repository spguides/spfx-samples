import { spfi, SPFI, SPFx } from '@pnp/sp';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import '@pnp/sp/fields';
import { WebPartContext } from '@microsoft/sp-webpart-base';
import { IOrder, IOrderService, IProduct, ORDERS_LIST, PRODUCTS_LIST } from '../models/IOrderModels';

// Method 1: PnPjs v4 (recommended)
export class PnPOrderService implements IOrderService {
  private _sp: SPFI;

  constructor(context: WebPartContext) {
    this._sp = spfi().using(SPFx(context));
  }

  public async getProducts(): Promise<IProduct[]> {
    const items: { Id: number; Title: string }[] = await this._sp.web.lists
      .getByTitle(PRODUCTS_LIST)
      .items.select('Id', 'Title')
      .orderBy('Title')();
    return items.map(i => ({ id: i.Id, title: i.Title }));
  }

  public async getStatusChoices(): Promise<string[]> {
    const field: { Choices: string[] } = await this._sp.web.lists
      .getByTitle(ORDERS_LIST)
      .fields.getByInternalNameOrTitle('OrderStatus')
      .select('Choices')();
    return field.Choices;
  }

  public async getOrders(productId: number, status?: string): Promise<IOrder[]> {
    let filter: string = `ProductId eq ${productId}`;
    if (status) {
      filter += ` and OrderStatus eq '${status}'`;
    }
    const items: any[] = await this._sp.web.lists // eslint-disable-line @typescript-eslint/no-explicit-any
      .getByTitle(ORDERS_LIST)
      .items.select('Id', 'Title', 'CustomerName', 'Quantity', 'OrderTotal', 'OrderDate', 'OrderStatus', 'Paid')
      .filter(filter)
      .orderBy('Title')
      .top(500)();
    return items.map(i => ({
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
