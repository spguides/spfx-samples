import * as React from 'react';
import { PrimaryButton } from '@fluentui/react/lib/Button';
import { WebPartTitle } from '@pnp/spfx-controls-react/lib/WebPartTitle';
import { Placeholder } from '@pnp/spfx-controls-react/lib/Placeholder';
import { ListItemPicker } from '@pnp/spfx-controls-react/lib/ListItemPicker';
import { IPeoplePickerContext, PeoplePicker, PrincipalType } from '@pnp/spfx-controls-react/lib/PeoplePicker';
import { DateTimePicker, DateConvention } from '@pnp/spfx-controls-react/lib/DateTimePicker';
import styles from './PnpControlsDemo.module.scss';
import type { IPnpControlsDemoProps } from './IPnpControlsDemoProps';

interface IPickedItem {
  key: string | number;
  name: string;
}

interface IPickedPerson {
  text?: string;
  secondaryText?: string;
}

const PnpControlsDemo: React.FC<IPnpControlsDemoProps> = (props) => {
  const [orders, setOrders] = React.useState<IPickedItem[]>([]);
  const [owner, setOwner] = React.useState<IPickedPerson[]>([]);
  const [dueDate, setDueDate] = React.useState<Date | undefined>(undefined);
  const [summary, setSummary] = React.useState<string>('');

  const peoplePickerContext: IPeoplePickerContext = {
    absoluteUrl: props.context.pageContext.web.absoluteUrl,
    msGraphClientFactory: props.context.msGraphClientFactory,
    spHttpClient: props.context.spHttpClient
  };

  // Default owner chosen in the property pane (PropertyFieldPeoplePicker)
  const defaultOwnerEmails: string[] = (props.defaultOwner || [])
    .map((p) => p.email || p.login)
    .filter((v): v is string => !!v);

  // No list picked in the property pane yet: show the PnP Placeholder
  if (!props.listId) {
    return (
      <Placeholder
        iconName="Edit"
        iconText="Configure the Order Follow-up web part"
        description="Pick the orders list in the web part properties to start."
        buttonLabel="Configure"
        onConfigure={props.onConfigure}
      />
    );
  }

  const createSummary = (): void => {
    const orderText = orders.map((o) => o.name).join(', ') || 'no order';
    // PeoplePicker doesn't call onChange for defaultSelectedUsers, so fall back to the default owner
    const ownerNames = owner.length > 0
      ? owner.map((p) => p.text)
      : (props.defaultOwner || []).map((p) => p.fullName);
    const ownerText = ownerNames.join(', ') || 'nobody';
    const dateText = dueDate ? dueDate.toLocaleDateString('en-US') : 'no date';
    setSummary(`Follow up on ${orderText} - owner: ${ownerText} - due ${dateText}`);
  };

  return (
    <section className={styles.pnpControlsDemo}>
      <WebPartTitle
        displayMode={props.displayMode}
        title={props.title}
        updateProperty={props.updateTitle}
      />

      <div className={styles.field}>
        <label className={styles.label}>Order</label>
        <ListItemPicker
          listId={props.listId}
          columnInternalName="Title"
          keyColumnInternalName="Id"
          orderBy="Title asc"
          itemLimit={1}
          placeholder="Type an order number, e.g. SO-11"
          noResultsFoundText="No order matches"
          onSelectedItem={(items: IPickedItem[]) => setOrders(items)}
          context={props.context}
        />
      </div>

      <div className={styles.field}>
        <PeoplePicker
          context={peoplePickerContext}
          titleText="Follow-up owner"
          personSelectionLimit={1}
          principalTypes={[PrincipalType.User]}
          defaultSelectedUsers={defaultOwnerEmails}
          resolveDelay={300}
          onChange={(items: IPickedPerson[]) => setOwner(items)}
        />
      </div>

      <div className={styles.field}>
        <DateTimePicker
          label="Follow-up date"
          dateConvention={DateConvention.Date}
          value={dueDate}
          onChange={(date?: Date | null) => setDueDate(date || undefined)}
        />
      </div>

      <PrimaryButton text="Create summary" onClick={createSummary} />
      {summary && <p className={styles.summary}>{summary}</p>}
    </section>
  );
};

export default PnpControlsDemo;
