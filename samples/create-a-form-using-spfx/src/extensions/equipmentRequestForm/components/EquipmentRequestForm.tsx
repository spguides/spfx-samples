import * as React from 'react';
import { FormDisplayMode } from '@microsoft/sp-core-library';
import { PrimaryButton, DefaultButton, MessageBar, MessageBarType, Spinner, Stack } from '@fluentui/react';

import styles from './EquipmentRequestForm.module.scss';
import * as strings from 'EquipmentRequestFormFormCustomizerStrings';
import { HardwareRequestService } from '../../../common/HardwareRequestService';
import { IHardwareRequest, FormErrors, emptyRequest, validate } from '../../../common/IHardwareRequest';
import { HardwareRequestFields } from '../../../common/HardwareRequestFields';

export interface IEquipmentRequestFormProps {
  service: HardwareRequestService;
  displayMode: FormDisplayMode;
  itemId?: number;
  heading: string;
  onSave: () => void;
  onClose: () => void;
}

const modeLabel = (mode: FormDisplayMode): string =>
  mode === FormDisplayMode.New ? 'New' : mode === FormDisplayMode.Edit ? 'Edit' : 'View';

const EquipmentRequestForm: React.FC<IEquipmentRequestFormProps> = (props) => {
  const { service, displayMode, itemId } = props;
  const [values, setValues] = React.useState<IHardwareRequest>(emptyRequest());
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [equipmentTypes, setEquipmentTypes] = React.useState<string[]>([]);
  const [departments, setDepartments] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | undefined>();
  const readOnly = displayMode === FormDisplayMode.Display;

  // Choices always; the item only for Edit and Display forms.
  React.useEffect(() => {
    const loadItem = displayMode !== FormDisplayMode.New && itemId
      ? service.getRequest(itemId)
      : Promise.resolve(emptyRequest());
    Promise.all([service.getChoices('EquipmentType'), service.getChoices('Department'), loadItem])
      .then(([types, depts, item]) => {
        setEquipmentTypes(types);
        setDepartments(depts);
        setValues(item);
        setLoading(false);
      })
      .catch((e: Error) => {
        setError(e.message);
        setLoading(false);
      });
  }, [service, displayMode, itemId]);

  const onSave = async (): Promise<void> => {
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      return;
    }
    setSaving(true);
    setError(undefined);
    try {
      if (displayMode === FormDisplayMode.New) {
        await service.createRequest(values);
      } else if (itemId) {
        await service.updateRequest(itemId, values);
      }
      props.onSave();
    } catch (e) {
      setError((e as Error).message);
      setSaving(false);
    }
  };

  if (loading) {
    return <Spinner label="Loading the request..." />;
  }

  return (
    <div className={styles.equipmentRequestForm}>
      <h2 className={styles.heading}>{props.heading} ({modeLabel(displayMode)})</h2>
      {error && <MessageBar messageBarType={MessageBarType.error}>{error}</MessageBar>}
      <HardwareRequestFields
        values={values}
        errors={errors}
        equipmentTypes={equipmentTypes}
        departments={departments}
        disabled={readOnly || saving}
        onChange={changes => {
          setValues(v => ({ ...v, ...changes }));
          setErrors(e => {
            const next = { ...e };
            Object.keys(changes).forEach(k => delete next[k as keyof IHardwareRequest]);
            return next;
          });
        }}
      />
      <Stack horizontal tokens={{ childrenGap: 8 }} className={styles.buttons}>
        {!readOnly && <PrimaryButton text={strings.Save} disabled={saving} onClick={onSave} />}
        <DefaultButton text={readOnly ? strings.Close : strings.Cancel} disabled={saving} onClick={props.onClose} />
        {saving && <Spinner label="Saving..." labelPosition="right" />}
      </Stack>
    </div>
  );
};

export default EquipmentRequestForm;
