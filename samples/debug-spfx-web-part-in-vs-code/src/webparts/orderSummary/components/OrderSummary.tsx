import * as React from 'react';
import styles from './OrderSummary.module.scss';
import type { IOrderSummaryProps } from './IOrderSummaryProps';

const usd: Intl.NumberFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const OrderSummary: React.FC<IOrderSummaryProps> = (props) => {
  const { listTitle, summary, errorMessage } = props;

  if (errorMessage) {
    return <div className={styles.error}>{errorMessage}</div>;
  }
  if (!summary) {
    return <div className={styles.orderSummary}>Loading {listTitle}...</div>;
  }

  return (
    <section className={styles.orderSummary}>
      <h2>{listTitle}</h2>
      <p>{summary.orderCount} orders, {usd.format(summary.grandTotal)} in total</p>
      <table className={styles.table}>
        <thead>
          <tr><th>Status</th><th>Orders</th><th>Total</th></tr>
        </thead>
        <tbody>
          {summary.byStatus.map(row => (
            <tr key={row.status}>
              <td>{row.status}</td>
              <td>{row.count}</td>
              <td>{usd.format(row.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default OrderSummary;
