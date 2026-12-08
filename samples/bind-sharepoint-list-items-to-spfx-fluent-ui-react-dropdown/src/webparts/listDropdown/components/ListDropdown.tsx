import * as React from 'react';
import { Dropdown, IDropdownOption, MessageBar, MessageBarType, Spinner, Stack, Text } from '@fluentui/react';
import styles from './ListDropdown.module.scss';
import { IListDropdownProps } from './IListDropdownProps';
import { IOrder } from '../models/IOrderModels';

const ALL: string = '__all';
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const ListDropdown: React.FC<IListDropdownProps> = ({ service, methodName, defaultProductId }) => {
  const [productOptions, setProductOptions] = React.useState<IDropdownOption[]>([]);
  const [statusOptions, setStatusOptions] = React.useState<IDropdownOption[]>([]);
  const [orders, setOrders] = React.useState<IOrder[]>([]);
  const [productId, setProductId] = React.useState<number | undefined>(defaultProductId);
  const [status, setStatus] = React.useState<string>(ALL);
  const [orderId, setOrderId] = React.useState<number | undefined>();
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string>('');

  // 1. Load the product options and the OrderStatus choices once
  React.useEffect(() => {
    Promise.all([service.getProducts(), service.getStatusChoices()])
      .then(([products, choices]) => {
        setProductOptions(products.map(p => ({ key: p.id, text: p.title })));
        setStatusOptions([{ key: ALL, text: 'All statuses' }, ...choices.map(c => ({ key: c, text: c }))]);
        setLoading(false);
      })
      .catch((e: Error) => {
        setError(e.message);
        setLoading(false);
      });
  }, [service]);

  // Follow the default product when it changes in the property pane
  React.useEffect(() => setProductId(defaultProductId), [defaultProductId]);

  // 2. Reload the orders whenever the product or status changes
  React.useEffect(() => {
    setOrderId(undefined);
    if (productId === undefined) {
      setOrders([]);
      return;
    }
    service.getOrders(productId, status === ALL ? undefined : status)
      .then(setOrders)
      .catch((e: Error) => setError(e.message));
  }, [service, productId, status]);

  const orderOptions: IDropdownOption[] = orders.map(o => ({ key: o.id, text: `${o.title} - ${o.customerName}` }));
  const selected: IOrder | undefined = orders.find(o => o.id === orderId);

  if (loading) {
    return <Spinner label="Loading products..." />;
  }

  return (
    <section className={styles.listDropdown}>
      <Text variant="large" block>Product orders <span className={styles.method}>({methodName})</span></Text>
      {error && <MessageBar messageBarType={MessageBarType.error}>{error}</MessageBar>}
      <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
        <Dropdown
          label="Product"
          placeholder="Select a product"
          options={productOptions}
          selectedKey={productId ?? null}
          onChange={(_, option) => setProductId(option ? Number(option.key) : undefined)}
          styles={{ root: { width: 220 } }}
        />
        <Dropdown
          label="Order status"
          options={statusOptions}
          selectedKey={status}
          onChange={(_, option) => setStatus(option ? String(option.key) : ALL)}
          styles={{ root: { width: 180 } }}
        />
        <Dropdown
          label={`Order (${orders.length})`}
          placeholder={productId === undefined ? 'Pick a product first' : 'Select an order'}
          options={orderOptions}
          selectedKey={orderId ?? null}
          disabled={orders.length === 0}
          onChange={(_, option) => setOrderId(option ? Number(option.key) : undefined)}
          styles={{ root: { width: 280 } }}
        />
      </Stack>
      {selected && (
        <dl className={styles.details}>
          <dt>Order</dt><dd>{selected.title}</dd>
          <dt>Customer</dt><dd>{selected.customerName || '-'}</dd>
          <dt>Quantity</dt><dd>{selected.quantity ?? '-'}</dd>
          <dt>Order total</dt><dd>{selected.orderTotal !== undefined ? usd.format(selected.orderTotal) : '-'}</dd>
          <dt>Order date</dt><dd>{selected.orderDate ? new Date(selected.orderDate).toLocaleDateString('en-US') : '-'}</dd>
          <dt>Status</dt><dd>{selected.orderStatus || '-'}</dd>
          <dt>Paid</dt><dd>{selected.paid ? 'Yes' : 'No'}</dd>
        </dl>
      )}
    </section>
  );
};

export default ListDropdown;
