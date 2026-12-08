// One row of the SPGDemo Orders list, flattened for the table.
export interface IOrder {
  id: number;
  orderNumber: string;
  customer: string;
  product: string;
  quantity: number;
  orderTotal: number;
  orderDate: Date | undefined;
  orderDateText: string;
  status: string;
  salesRep: string;
}

// Raw item shape that SharePoint returns for our $select and $expand.
// Empty columns come back as null, so every column except Id and Title is optional.
export interface IOrderItem {
  Id: number;
  Title: string;
  CustomerName?: string;
  Quantity?: number;
  OrderTotal?: number;
  OrderDate?: string;
  OrderStatus?: string;
  Product?: { Title?: string };
  SalesRep?: { Title?: string };
  FieldValuesAsText?: { OrderDate?: string };
}
