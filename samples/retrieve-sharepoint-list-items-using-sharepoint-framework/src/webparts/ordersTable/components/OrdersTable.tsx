import * as React from 'react';
import {
  DetailsList, DetailsListLayoutMode, SelectionMode, IColumn,
  Spinner, SpinnerSize, MessageBar, MessageBarType
} from '@fluentui/react';
import styles from './OrdersTable.module.scss';
import type { IOrdersTableProps } from './IOrdersTableProps';
import { IOrder } from '../models/IOrder';

const usd: Intl.NumberFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const baseColumns: IColumn[] = [
  { key: 'orderNumber', name: 'Order', fieldName: 'orderNumber', minWidth: 55, maxWidth: 70, isResizable: true },
  { key: 'customer', name: 'Customer', fieldName: 'customer', minWidth: 125, maxWidth: 170, isResizable: true },
  { key: 'product', name: 'Product', fieldName: 'product', minWidth: 85, maxWidth: 120, isResizable: true },
  { key: 'quantity', name: 'Qty', fieldName: 'quantity', minWidth: 25, maxWidth: 40 },
  {
    key: 'orderTotal', name: 'Total', fieldName: 'orderTotal', minWidth: 70, maxWidth: 100,
    onRender: (item: IOrder) => usd.format(item.orderTotal)
  },
  {
    key: 'orderDate', name: 'Date', fieldName: 'orderDate', minWidth: 80, maxWidth: 90,
    // Text from FieldValuesAsText = the same date the list shows; sorting still uses the real Date.
    onRender: (item: IOrder) => item.orderDateText
  },
  { key: 'status', name: 'Status', fieldName: 'status', minWidth: 65, maxWidth: 90 },
  { key: 'salesRep', name: 'Sales Rep', fieldName: 'salesRep', minWidth: 70, maxWidth: 120 }
];

function sortValue(order: IOrder, key: keyof IOrder): string | number | boolean {
  const value = order[key];
  if (value instanceof Date) return value.getTime();
  return value === undefined ? '' : value;
}

function sortOrders(items: IOrder[], key: keyof IOrder, descending: boolean): IOrder[] {
  return [...items].sort((a, b) => {
    const x = sortValue(a, key);
    const y = sortValue(b, key);
    if (x === y) return 0;
    return (x > y ? 1 : -1) * (descending ? -1 : 1);
  });
}

const OrdersTable: React.FC<IOrdersTableProps> = (props) => {
  const { listTitle, itemLimit, useRest, service } = props;
  const [items, setItems] = React.useState<IOrder[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string>('');
  const [sortKey, setSortKey] = React.useState<keyof IOrder>('orderDate');
  const [descending, setDescending] = React.useState<boolean>(true);

  // Reload whenever the list title, item limit or data source changes in the property pane.
  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    const load = useRest ? service.getOrdersRest(listTitle, itemLimit) : service.getOrders(listTitle, itemLimit);
    load
      .then((orders) => { if (!cancelled) { setItems(orders); setLoading(false); } })
      .catch((err: Error) => { if (!cancelled) { setItems([]); setError(err.message); setLoading(false); } });
    return () => { cancelled = true; };
  }, [listTitle, itemLimit, useRest, service]);

  const onColumnClick = (ev: React.MouseEvent<HTMLElement>, column: IColumn): void => {
    const key = column.key as keyof IOrder;
    setDescending(key === sortKey ? !descending : false);
    setSortKey(key);
  };

  const columns: IColumn[] = baseColumns.map((c) => ({
    ...c,
    isSorted: c.key === sortKey,
    isSortedDescending: c.key === sortKey && descending,
    onColumnClick
  }));
  const sorted: IOrder[] = React.useMemo(() => sortOrders(items, sortKey, descending), [items, sortKey, descending]);

  return (
    <section className={styles.ordersTable}>
      <div className={styles.header}>
        <h2 className={styles.title}>{listTitle}</h2>
        {!loading && !error && (
          <span className={styles.count}>{`${items.length} orders loaded with ${useRest ? 'SPHttpClient' : 'PnPjs'}`}</span>
        )}
      </div>
      {loading && <Spinner size={SpinnerSize.large} label="Loading orders..." />}
      {error && (
        <MessageBar messageBarType={MessageBarType.error} isMultiline={true}>
          {`Couldn't load "${listTitle}": ${error}`}
        </MessageBar>
      )}
      {!loading && !error && (
        <DetailsList
          items={sorted}
          columns={columns}
          setKey="id"
          layoutMode={DetailsListLayoutMode.justified}
          selectionMode={SelectionMode.none}
          compact={true}
        />
      )}
    </section>
  );
};

export default OrdersTable;
