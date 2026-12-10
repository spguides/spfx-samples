import * as React from 'react';
import styles from './OrderHealth.module.scss';
import type { IOrderHealthProps } from './IOrderHealthProps';

const usd: Intl.NumberFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const OrderHealth: React.FC<IOrderHealthProps> = (props) => {
  const { listTitle, health, errorMessage } = props;

  if (errorMessage) {
    return <div className={styles.error}>{errorMessage}</div>;
  }
  if (!health) {
    return <div className={styles.orderHealth}>Checking {listTitle}...</div>;
  }

  return (
    <section className={styles.orderHealth}>
      <h2>Order health: {listTitle}</h2>
      <div className={styles.cards}>
        <div className={styles.card}><strong>{health.orderCount}</strong>orders checked</div>
        <div className={styles.card}><strong>{health.unpaidCount}</strong>unpaid orders</div>
        <div className={styles.card}><strong>{usd.format(health.unpaidTotal)}</strong>still to collect</div>
      </div>
      {health.missingStatus.length > 0 && (
        <p className={styles.warning}>Missing status: {health.missingStatus.join(', ')}</p>
      )}
    </section>
  );
};

export default OrderHealth;
