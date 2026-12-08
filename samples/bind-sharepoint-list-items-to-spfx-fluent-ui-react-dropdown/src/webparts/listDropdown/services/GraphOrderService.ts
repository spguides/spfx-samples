import { MSGraphClientV3 } from '@microsoft/sp-http';
import { WebPartContext } from '@microsoft/sp-webpart-base';
import { IOrder, IOrderService, IProduct, ORDERS_LIST, PRODUCTS_LIST } from '../models/IOrderModels';

// Method 3: Microsoft Graph through MSGraphClientV3 (needs Sites.Read.All approved for SPFx)
export class GraphOrderService implements IOrderService {
  constructor(private _context: WebPartContext) { }

  // Graph site id = "{hostname},{site collection id},{web id}"
  private get _siteId(): string {
    const page = this._context.pageContext;
    return `${new URL(page.web.absoluteUrl).hostname},${page.site.id.toString()},${page.web.id.toString()}`;
  }

  private async _client(): Promise<MSGraphClientV3> {
    return this._context.msGraphClientFactory.getClient('3');
  }

  public async getProducts(): Promise<IProduct[]> {
    const client = await this._client();
    const res = await client
      .api(`/sites/${this._siteId}/lists/${encodeURIComponent(PRODUCTS_LIST)}/items`)
      .expand('fields($select=Title)')
      .get();
    return res.value
      .map((i: { id: string; fields: { Title: string } }) => ({ id: Number(i.id), title: i.fields.Title }))
      .sort((a: IProduct, b: IProduct) => a.title.localeCompare(b.title));
  }

  public async getStatusChoices(): Promise<string[]> {
    const client = await this._client();
    const res = await client
      .api(`/sites/${this._siteId}/lists/${encodeURIComponent(ORDERS_LIST)}/columns`)
      .select('name,choice')
      .get();
    const column = res.value.find((c: { name: string }) => c.name === 'OrderStatus');
    return column.choice.choices;
  }

  public async getOrders(productId: number, status?: string): Promise<IOrder[]> {
    let filter: string = `fields/ProductLookupId eq '${productId}'`;
    if (status) {
      filter += ` and fields/OrderStatus eq '${status}'`;
    }
    const client = await this._client();
    const res = await client
      .api(`/sites/${this._siteId}/lists/${encodeURIComponent(ORDERS_LIST)}/items`)
      // Product and OrderStatus aren't indexed, so Graph needs this header to filter on them
      .header('Prefer', 'HonorNonIndexedQueriesWarningMayFailRandomly')
      .expand('fields($select=Title,CustomerName,Quantity,OrderTotal,OrderDate,OrderStatus,Paid)')
      .filter(filter)
      .top(500)
      .get();
    return res.value
      .map((i: any) => ({ // eslint-disable-line @typescript-eslint/no-explicit-any
        id: Number(i.id),
        title: i.fields.Title,
        customerName: i.fields.CustomerName || '',
        quantity: i.fields.Quantity ?? undefined,
        orderTotal: i.fields.OrderTotal ?? undefined,
        orderDate: i.fields.OrderDate ?? undefined,
        orderStatus: i.fields.OrderStatus || '',
        paid: !!i.fields.Paid
      }))
      .sort((a: IOrder, b: IOrder) => a.title.localeCompare(b.title));
  }
}
