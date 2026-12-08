import * as React from 'react';
import { Accordion } from '@pnp/spfx-controls-react/lib/Accordion';
import { MessageBar, MessageBarType, Spinner } from '@fluentui/react';
import styles from './SpgAccordion.module.scss';
import { ISpgAccordionProps } from './ISpgAccordionProps';
import { IFaqItem } from '../models/IFaqItem';
import StaticAccordion from './StaticAccordion';

export default function SpgAccordion(props: ISpgAccordionProps): React.ReactElement<ISpgAccordionProps> {
  const { heading, dataSource, listTitle, maxItems, expandFirst, service } = props;
  const [items, setItems] = React.useState<IFaqItem[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string>('');

  React.useEffect(() => {
    if (dataSource !== 'list' || !listTitle) { return; }
    const load = async (): Promise<void> => {
      setLoading(true);
      setError('');
      try {
        setItems(await service.getFaqs(listTitle, maxItems));
      } catch (e) {
        setError(`Couldn't read the list "${listTitle}": ${(e as Error).message}`);
      } finally {
        setLoading(false);
      }
    };
    load().catch(console.error);
  }, [dataSource, listTitle, maxItems]);

  return (
    <section className={styles.spgAccordion}>
      {heading && <h2 className={styles.heading}>{heading}</h2>}
      {dataSource === 'static' && <StaticAccordion expandFirst={expandFirst} />}
      {dataSource === 'list' && loading && <Spinner label="Loading FAQs..." />}
      {dataSource === 'list' && error && <MessageBar messageBarType={MessageBarType.error}>{error}</MessageBar>}
      {dataSource === 'list' && !loading && !error && items.length === 0 &&
        <MessageBar>{`No FAQs found in the list ${listTitle}.`}</MessageBar>}
      {dataSource === 'list' && items.map((item, index) => (
        <Accordion
          key={`${item.Id}-${expandFirst}`}
          title={item.Title}
          defaultCollapsed={!(expandFirst && index === 0)}
          className={styles.item}
          collapsedIcon="ChevronRightMed"
          expandedIcon="ChevronDownMed"
        >
          <div className={styles.answer}>
            <p>{item.Answer}</p>
            {item.Category && <span className={styles.category}>{item.Category}</span>}
          </div>
        </Accordion>
      ))}
    </section>
  );
}
