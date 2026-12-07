import * as React from 'react';
import { MessageBar, MessageBarType, Spinner } from '@fluentui/react';
import * as strings from 'OrdersOverviewWebPartStrings';

import styles from './OrdersOverview.module.scss';
import { IOrdersOverviewProps } from './IOrdersOverviewProps';
import { IOrder } from '../../../common/OrdersService';
import { LOCALE, DATE_FORMAT, CURRENCY_FORMAT, PAGE_SIZE } from '../../../common/constants';

const dateText = (value?: string): string =>
  value ? new Date(value).toLocaleDateString(LOCALE, DATE_FORMAT) : strings.EmptyValue;

const moneyText = (value?: number): string =>
  typeof value === 'number' ? value.toLocaleString(LOCALE, CURRENCY_FORMAT) : strings.EmptyValue;

const OrdersOverview: React.FC<IOrdersOverviewProps> = ({ heading, status, service }) => {
  const [orders, setOrders] = React.useState<IOrder[] | undefined>(undefined);
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    setOrders(undefined);
    setFailed(false);
    service.getOrders(status || undefined)
      .then(setOrders)
      .catch(() => setFailed(true));
  }, [service, status]);

  return (
    <section className={styles.ordersOverview}>
      <h2 className={styles.heading}>{heading}</h2>
      {failed && <MessageBar messageBarType={MessageBarType.error}>{strings.LoadError}</MessageBar>}
      {!failed && !orders && <Spinner label={strings.Loading} />}
      {orders && orders.length === 0 && <p>{strings.NoOrders}</p>}
      {orders && orders.length > 0 && (
        <>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>{strings.ColOrder}</th>
                <th>{strings.ColCustomer}</th>
                <th>{strings.ColDate}</th>
                <th>{strings.ColStatus}</th>
                <th className={styles.num}>{strings.ColTotal}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.Id}>
                  <td>{o.Title}</td>
                  <td>{o.CustomerName || strings.EmptyValue}</td>
                  <td>{dateText(o.OrderDate)}</td>
                  <td>{o.OrderStatus || strings.EmptyValue}</td>
                  <td className={styles.num}>{moneyText(o.OrderTotal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.note}>
            {strings.Showing.replace('{0}', String(orders.length)).replace('{1}', String(PAGE_SIZE))}
          </p>
        </>
      )}
    </section>
  );
};

export default OrdersOverview;
