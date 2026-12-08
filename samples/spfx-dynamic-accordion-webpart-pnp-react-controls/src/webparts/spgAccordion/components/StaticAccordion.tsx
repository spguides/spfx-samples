import * as React from 'react';
import { Accordion } from '@pnp/spfx-controls-react/lib/Accordion';
import styles from './SpgAccordion.module.scss';

const items = [
  { question: 'What are the IT Service Desk hours?', answer: 'Monday to Friday, 7:00 AM to 7:00 PM Eastern Time. Urgent outages are covered 24/7 by the on-call engineer.' },
  { question: 'How do I contact the IT Service Desk?', answer: 'Call extension 4357 (HELP) or email servicedesk@spguides.com. Every request gets a ticket number.' },
  { question: 'How fast will my ticket be answered?', answer: 'High-priority tickets within 1 hour, normal tickets within 1 business day.' }
];

export default function StaticAccordion(props: { expandFirst: boolean }): React.ReactElement {
  return (
    <div>
      {items.map((item, index) => (
        <Accordion
          key={`${index}-${props.expandFirst}`}
          title={item.question}
          defaultCollapsed={!(props.expandFirst && index === 0)}
          className={styles.item}
          collapsedIcon="ChevronRightMed"
          expandedIcon="ChevronDownMed"
        >
          <p className={styles.answer}>{item.answer}</p>
        </Accordion>
      ))}
    </div>
  );
}
