import * as React from 'react';
import {
  ChoiceGroup, DatePicker, Dropdown, IDropdownOption, MessageBar, MessageBarType,
  Pivot, PivotItem, PrimaryButton, Spinner, Stack, TextField
} from '@fluentui/react';
import styles from './FilterOrders.module.scss';
import { IFilterOrdersProps } from './IFilterOrdersProps';
import { IOrder, QueryVia } from '../models/IOrder';
import { OrdersGrid } from './OrdersGrid';
import { dateRangeFilter, personFilter, statusCaml, statusFilter } from '../services/filters';

const statuses: IDropdownOption[] = ['', 'New', 'Processing', 'Shipped', 'Delivered']
  .map(s => ({ key: s, text: s || '(any status)' }));
const usDate = (d?: Date): string => (d ? d.toLocaleDateString('en-US') : '');

const FilterOrders: React.FC<IFilterOrdersProps> = ({ service, listTitle, userDisplayName }) => {
  const [via, setVia] = React.useState<QueryVia>('pnp');
  const [status, setStatus] = React.useState<string>('Shipped');
  const [minTotal, setMinTotal] = React.useState<string>('400');
  const [person, setPerson] = React.useState<'SalesRep' | 'Author'>('SalesRep');
  const [userId, setUserId] = React.useState<number>(0);
  const [from, setFrom] = React.useState<Date | undefined>();
  const [to, setTo] = React.useState<Date | undefined>();
  const [orders, setOrders] = React.useState<IOrder[] | undefined>();
  const [query, setQuery] = React.useState<string>('');
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string>('');

  // Look up the signed-in user's ID once (needed for "My orders").
  React.useEffect(() => {
    service.getCurrentUserId().then(setUserId).catch(() => setUserId(0));
  }, [service]);

  const run = async (label: string, load: () => Promise<IOrder[]>): Promise<void> => {
    setLoading(true);
    setError('');
    setQuery(label);
    try {
      setOrders(await load());
    } catch (e) {
      setOrders(undefined);
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const total: number | undefined = minTotal.trim() ? Number(minTotal) : undefined;

  const byStatus = (): Promise<void> => {
    const filter: string = statusFilter(status, total);
    return run(filter, () => service.getOrders(filter, via));
  };
  const myOrders = (): Promise<void> => {
    const filter: string = personFilter(person, userId);
    return run(filter, () => service.getOrders(filter, via));
  };
  const byDates = (): Promise<void> => {
    if (!from || !to) {
      setError('Pick both a start date and an end date.');
      return Promise.resolve();
    }
    const filter: string = dateRangeFilter('OrderDate', from, to);
    return run(filter, () => service.getOrders(filter, via));
  };
  const byCaml = (): Promise<void> => {
    const viewXml: string = statusCaml(status, total);
    return run(viewXml, () => service.getOrdersCaml(viewXml));
  };

  return (
    <section className={styles.filterOrders}>
      <h2 className={styles.title}>Filter {listTitle}</h2>
      <ChoiceGroup
        label="Query with"
        selectedKey={via}
        onChange={(_, o) => setVia(o?.key as QueryVia)}
        options={[{ key: 'pnp', text: 'PnPjs' }, { key: 'rest', text: 'SPHttpClient (REST API)' }]}
        styles={{ flexContainer: { display: 'flex', gap: 16 } }}
      />
      <Pivot className={styles.tabs}>
        <PivotItem headerText="Status and total">
          <Stack horizontal wrap tokens={{ childrenGap: 12 }} verticalAlign="end" className={styles.form}>
            <Dropdown label="Order status" options={statuses} selectedKey={status}
              onChange={(_, o) => setStatus(String(o?.key))} styles={{ root: { width: 160 } }} />
            <TextField label="Minimum total (USD)" value={minTotal} type="number"
              onChange={(_, v) => setMinTotal(v || '')} styles={{ root: { width: 160 } }} />
            <PrimaryButton text="Apply filter" onClick={byStatus} />
          </Stack>
        </PivotItem>
        <PivotItem headerText="My orders">
          <Stack horizontal wrap tokens={{ childrenGap: 12 }} verticalAlign="end" className={styles.form}>
            <ChoiceGroup label={`Signed in as ${userDisplayName} (user ID ${userId})`} selectedKey={person}
              onChange={(_, o) => setPerson(o?.key as 'SalesRep' | 'Author')}
              options={[{ key: 'SalesRep', text: 'Assigned to me (SalesRep)' }, { key: 'Author', text: 'Created by me (Author)' }]} />
            <PrimaryButton text="Show my orders" onClick={myOrders} disabled={!userId} />
          </Stack>
        </PivotItem>
        <PivotItem headerText="Date range">
          <Stack horizontal wrap tokens={{ childrenGap: 12 }} verticalAlign="end" className={styles.form}>
            <DatePicker label="From" value={from} onSelectDate={d => setFrom(d || undefined)}
              formatDate={usDate} allowTextInput={true} placeholder="MM/DD/YYYY" styles={{ root: { width: 160 } }} />
            <DatePicker label="To (inclusive)" value={to} onSelectDate={d => setTo(d || undefined)}
              formatDate={usDate} allowTextInput={true} placeholder="MM/DD/YYYY" minDate={from} styles={{ root: { width: 160 } }} />
            <PrimaryButton text="Get orders" onClick={byDates} />
          </Stack>
        </PivotItem>
        <PivotItem headerText="CAML (large lists)">
          <Stack horizontal wrap tokens={{ childrenGap: 12 }} verticalAlign="end" className={styles.form}>
            <Dropdown label="Order status" options={statuses} selectedKey={status}
              onChange={(_, o) => setStatus(String(o?.key))} styles={{ root: { width: 160 } }} />
            <TextField label="Minimum total (USD)" value={minTotal} type="number"
              onChange={(_, v) => setMinTotal(v || '')} styles={{ root: { width: 160 } }} />
            <PrimaryButton text="Run CAML query" onClick={byCaml} />
          </Stack>
        </PivotItem>
      </Pivot>

      {query && <code className={styles.query}>{query}</code>}
      {loading && <Spinner label="Filtering orders..." />}
      {error && <MessageBar messageBarType={MessageBarType.error}>{error}</MessageBar>}
      {!loading && orders && (
        <>
          <p className={styles.count}>{orders.length} orders match</p>
          <OrdersGrid orders={orders} />
        </>
      )}
    </section>
  );
};

export default FilterOrders;
