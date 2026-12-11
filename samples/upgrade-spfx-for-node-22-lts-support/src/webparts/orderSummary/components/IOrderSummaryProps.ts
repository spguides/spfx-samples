import { SPHttpClient } from '@microsoft/sp-http';

export interface IOrder {
  Id: number;
  Title: string;
  CustomerName: string;
  OrderTotal?: number;
  OrderStatus: string;
}

export interface IOrderSummaryProps {
  listTitle: string;
  siteUrl: string;
  spHttpClient: SPHttpClient;
  hasTeamsContext: boolean;
}
