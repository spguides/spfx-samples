import * as React from 'react';
import { PrimaryButton, DefaultButton, MessageBar, MessageBarType, Spinner, Stack } from '@fluentui/react';
import styles from './EquipmentRequest.module.scss';
import { IEquipmentRequestProps } from './IEquipmentRequestProps';
import { IHardwareRequest, FormErrors, emptyRequest, validate } from '../../../common/IHardwareRequest';
import { HardwareRequestFields } from '../../../common/HardwareRequestFields';

interface IMessage {
  type: MessageBarType;
  text: string;
}

const EquipmentRequest: React.FC<IEquipmentRequestProps> = ({ service, listTitle }) => {
  const [values, setValues] = React.useState<IHardwareRequest>(emptyRequest());
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [equipmentTypes, setEquipmentTypes] = React.useState<string[]>([]);
  const [departments, setDepartments] = React.useState<string[]>([]);
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState<IMessage | undefined>();

  // Load the dropdown choices from the list columns once.
  React.useEffect(() => {
    Promise.all([service.getChoices('EquipmentType'), service.getChoices('Department')])
      .then(([types, depts]) => {
        setEquipmentTypes(types);
        setDepartments(depts);
      })
      .catch((e: Error) => setMessage({ type: MessageBarType.error, text: `Couldn't read the list: ${e.message}` }));
  }, [service]);

  const onChange = (changes: Partial<IHardwareRequest>): void => {
    setValues(v => ({ ...v, ...changes }));
    // Clear the error of the field the user just fixed.
    setErrors(e => {
      const next = { ...e };
      Object.keys(changes).forEach(k => delete next[k as keyof IHardwareRequest]);
      return next;
    });
    setMessage(undefined);
  };

  const onSubmit = async (): Promise<void> => {
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setMessage({ type: MessageBarType.warning, text: 'Fix the highlighted fields, then submit again.' });
      return;
    }
    setSaving(true);
    try {
      const id = await service.createRequest(values);
      setMessage({ type: MessageBarType.success, text: `Request #${id} was added to ${listTitle}.` });
      setValues(emptyRequest());
    } catch (e) {
      setMessage({ type: MessageBarType.error, text: `Save failed: ${(e as Error).message}` });
    } finally {
      setSaving(false);
    }
  };

  const onReset = (): void => {
    setValues(emptyRequest());
    setErrors({});
    setMessage(undefined);
  };

  return (
    <section className={styles.equipmentRequest}>
      <h2 className={styles.heading}>New hardware request</h2>
      {message && <MessageBar messageBarType={message.type}>{message.text}</MessageBar>}
      <HardwareRequestFields
        values={values}
        errors={errors}
        equipmentTypes={equipmentTypes}
        departments={departments}
        disabled={saving}
        onChange={onChange}
      />
      <Stack horizontal tokens={{ childrenGap: 8 }} className={styles.buttons}>
        <PrimaryButton text="Submit request" disabled={saving} onClick={onSubmit} />
        <DefaultButton text="Clear" disabled={saving} onClick={onReset} />
        {saving && <Spinner label="Saving..." labelPosition="right" />}
      </Stack>
    </section>
  );
};

export default EquipmentRequest;
