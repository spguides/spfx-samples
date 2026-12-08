import * as React from 'react';
import { DetailsList, DetailsListLayoutMode, IColumn, SelectionMode } from '@fluentui/react';
import { IOrder } from '../models/IOrder';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const columns: IColumn[] = [
  { key: 'order', name: 'Order', fieldName: 'orderNumber', minWidth: 55, maxWidth: 60 },
  { key: 'customer', name: 'Customer', fieldName: 'customer', minWidth: 100, maxWidth: 130 },
  { key: 'total', name: 'Total', minWidth: 65, maxWidth: 75,
    onRender: (o: IOrder) => (o.orderTotal ? usd.format(o.orderTotal) : '') },
  { key: 'date', name: 'Order date', fieldName: 'orderDateText', minWidth: 65, maxWidth: 75 },
  { key: 'utc', name: 'Stored (UTC)', fieldName: 'orderDateUtc', minWidth: 125, maxWidth: 135 },
  { key: 'status', name: 'Status', fieldName: 'status', minWidth: 60, maxWidth: 70 },
  { key: 'rep', name: 'Sales rep', fieldName: 'salesRep', minWidth: 50 }
];

export const OrdersGrid: React.FC<{ orders: IOrder[] }> = ({ orders }) => (
  <DetailsList
    items={orders}
    columns={columns}
    compact={true}
    selectionMode={SelectionMode.none}
    layoutMode={DetailsListLayoutMode.justified}
  />
);
