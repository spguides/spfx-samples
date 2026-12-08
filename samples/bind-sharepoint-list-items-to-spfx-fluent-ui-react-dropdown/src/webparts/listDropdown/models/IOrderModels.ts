// Shapes the React component works with - the same for every data method.
export interface IProduct {
  id: number;
  title: string;
}

export interface IOrder {
  id: number;
  title: string;          // order number, e.g. SO-1002
  customerName: string;
  quantity?: number;
  orderTotal?: number;
  orderDate?: string;      // ISO date string
  orderStatus: string;
  paid: boolean;
}

// Every data method (PnPjs, SPHttpClient, Graph) implements this contract.
export interface IOrderService {
  getProducts(): Promise<IProduct[]>;
  getStatusChoices(): Promise<string[]>;
  getOrders(productId: number, status?: string): Promise<IOrder[]>;
}

export const PRODUCTS_LIST: string = 'SPGDemo Products';
export const ORDERS_LIST: string = 'SPGDemo Orders';
