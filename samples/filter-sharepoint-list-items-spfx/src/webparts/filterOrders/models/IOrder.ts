// Raw item as the SharePoint REST API returns it (PnPjs and SPHttpClient).
export interface IOrderItem {
  Id: number;
  Title: string;
  CustomerName?: string;
  OrderTotal?: number;
  OrderDate?: string; // ISO 8601 in UTC, for example 2026-01-28T00:00:00Z
  OrderStatus?: string;
  SalesRep?: { Title: string };
  FieldValuesAsText?: { OrderDate: string }; // the date as the list shows it
}

// Flat row for the results table.
export interface IOrder {
  id: number;
  orderNumber: string;
  customer: string;
  orderTotal: number;
  orderDateUtc: string;
  orderDateText: string;
  status: string;
  salesRep: string;
}

export type QueryVia = 'pnp' | 'rest';
