import { Log } from '@microsoft/sp-core-library';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { WebPartContext } from '@microsoft/sp-webpart-base';

const LOG_SOURCE: string = 'OrderHealthService';

export interface IOrder {
  Title: string;
  OrderTotal?: number;
  OrderStatus?: string;
  Paid: boolean;
}

export interface IOrderHealth {
  orderCount: number;
  unpaidCount: number;
  unpaidTotal: number;
  missingStatus: string[];
}

export async function getOrders(context: WebPartContext, listTitle: string): Promise<IOrder[]> {
  const url: string = `${context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${listTitle}')/items` +
    `?$select=Title,OrderTotal,OrderStatus,Paid&$top=500`;
  const started: number = Date.now();
  const response: SPHttpClientResponse = await context.spHttpClient.get(url, SPHttpClient.configurations.v1);
  if (!response.ok) {
    const error: Error = new Error(`Could not read "${listTitle}" (HTTP ${response.status})`);
    Log.error(LOG_SOURCE, error, context.serviceScope);
    throw error;
  }
  const json: { value: IOrder[] } = await response.json();
  Log.info(LOG_SOURCE, `Loaded ${json.value.length} items in ${Date.now() - started} ms`, context.serviceScope);
  return json.value;
}

export function checkOrders(orders: IOrder[], context: WebPartContext): IOrderHealth {
  const health: IOrderHealth = { orderCount: orders.length, unpaidCount: 0, unpaidTotal: 0, missingStatus: [] };
  for (const order of orders) {
    if (!order.OrderStatus) {
      health.missingStatus.push(order.Title);
    }
    if (!order.Paid) {
      health.unpaidCount += 1;
      health.unpaidTotal += order.OrderTotal || 0;
    }
  }
  if (health.missingStatus.length > 0) {
    Log.warn(LOG_SOURCE, `Orders without a status: ${health.missingStatus.join(', ')}`, context.serviceScope);
  }
  return health;
}
