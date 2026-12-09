import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface IOrder {
  Title: string;
  OrderTotal: number;
  OrderStatus: string;
}

export interface IStatusTotal {
  status: string;
  count: number;
  total: number;
}

export interface IOrderSummary {
  orderCount: number;
  grandTotal: number;
  byStatus: IStatusTotal[];
}

export async function getOrders(context: WebPartContext, listTitle: string): Promise<IOrder[]> {
  const url: string = `${context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${listTitle}')/items` +
    `?$select=Title,OrderTotal,OrderStatus&$top=500`;
  const response: SPHttpClientResponse = await context.spHttpClient.get(url, SPHttpClient.configurations.v1);
  if (!response.ok) {
    throw new Error(`Could not read "${listTitle}" (HTTP ${response.status})`);
  }
  const json: { value: IOrder[] } = await response.json();
  return json.value;
}

export function summarizeOrders(orders: IOrder[]): IOrderSummary {
  const map: Map<string, IStatusTotal> = new Map();
  let grandTotal: number = 0;
  for (const order of orders) {
    const status: string = order.OrderStatus || 'No status';
    const amount: number = order.OrderTotal || 0;
    const row: IStatusTotal = map.get(status) || { status, count: 0, total: 0 };
    row.count += 1;
    row.total += amount;
    map.set(status, row);
    grandTotal += amount;
  }
  return {
    orderCount: orders.length,
    grandTotal,
    byStatus: Array.from(map.values()).sort((a, b) => b.total - a.total)
  };
}
