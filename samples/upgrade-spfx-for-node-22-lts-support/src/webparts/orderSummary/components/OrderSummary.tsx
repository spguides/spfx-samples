import * as React from 'react';
import styles from './OrderSummary.module.scss';
import type { IOrder, IOrderSummaryProps } from './IOrderSummaryProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

const OrderSummary: React.FC<IOrderSummaryProps> = (props) => {
  const [orders, setOrders] = React.useState<IOrder[]>([]);
  const [error, setError] = React.useState<string>('');

  React.useEffect(() => {
    const url: string = `${props.siteUrl}/_api/web/lists/getbytitle('${encodeURIComponent(props.listTitle)}')/items` +
      '?$select=Id,Title,CustomerName,OrderTotal,OrderStatus&$orderby=OrderDate desc&$top=5';

    props.spHttpClient.get(url, SPHttpClient.configurations.v1)
      .then((response: SPHttpClientResponse) => {
        if (!response.ok) {
          throw new Error(`SharePoint returned ${response.status}`);
        }
        return response.json();
      })
      .then((data: { value: IOrder[] }) => setOrders(data.value))
      .catch((err: Error) => setError(err.message));
  }, [props.listTitle, props.siteUrl]);

  // SharePoint returns null for an empty Currency column, so check the type first
  const money = (value?: number): string =>
    typeof value === 'number' ? value.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) : '-';

  return (
    <section className={`${styles.orderSummary} ${props.hasTeamsContext ? styles.teams : ''}`}>
      <h2>Latest orders from {props.listTitle}</h2>
      {error && <p className={styles.error}>Could not load orders: {error}</p>}
      <table className={styles.orders}>
        <thead>
          <tr><th>Order</th><th>Customer</th><th>Status</th><th>Total</th></tr>
        </thead>
        <tbody>
          {orders.map((order: IOrder) => (
            <tr key={order.Id}>
              <td>{order.Title}</td>
              <td>{order.CustomerName}</td>
              <td>{order.OrderStatus}</td>
              <td>{money(order.OrderTotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default OrderSummary;
