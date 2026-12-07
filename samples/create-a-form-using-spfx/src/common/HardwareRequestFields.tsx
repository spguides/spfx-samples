import * as React from 'react';
import { TextField, Dropdown, DatePicker, Stack, type IDropdownOption } from '@fluentui/react';
import { IHardwareRequest, FormErrors } from './IHardwareRequest';

export interface IHardwareRequestFieldsProps {
  values: IHardwareRequest;
  errors: FormErrors;
  equipmentTypes: string[];
  departments: string[];
  disabled?: boolean;
  onChange: (changes: Partial<IHardwareRequest>) => void;
}

const toOptions = (choices: string[]): IDropdownOption[] => choices.map(c => ({ key: c, text: c }));

// The six fields both the web part and the form customizer show.
export const HardwareRequestFields: React.FC<IHardwareRequestFieldsProps> = (props) => {
  const { values, errors, disabled, onChange } = props;
  return (
    <Stack tokens={{ childrenGap: 12 }}>
      <TextField
        label="Request title"
        required
        disabled={disabled}
        value={values.Title}
        errorMessage={errors.Title}
        onChange={(_, v) => onChange({ Title: v ?? '' })}
      />
      <Dropdown
        label="Equipment type"
        required
        disabled={disabled}
        placeholder="Select equipment"
        options={toOptions(props.equipmentTypes)}
        selectedKey={values.EquipmentType || null}
        errorMessage={errors.EquipmentType}
        onChange={(_, o) => onChange({ EquipmentType: String(o?.key ?? '') })}
      />
      <Dropdown
        label="Department"
        required
        disabled={disabled}
        placeholder="Select department"
        options={toOptions(props.departments)}
        selectedKey={values.Department || null}
        errorMessage={errors.Department}
        onChange={(_, o) => onChange({ Department: String(o?.key ?? '') })}
      />
      <DatePicker
        label="Needed by"
        isRequired
        disabled={disabled}
        placeholder="Select a date"
        value={values.NeededBy}
        minDate={new Date()}
        textField={{ errorMessage: errors.NeededBy }}
        onSelectDate={d => onChange({ NeededBy: d ?? undefined })}
      />
      <TextField
        label="Estimated cost (USD)"
        prefix="$"
        disabled={disabled}
        value={values.EstimatedCost}
        errorMessage={errors.EstimatedCost}
        onChange={(_, v) => onChange({ EstimatedCost: v ?? '' })}
      />
      <TextField
        label="Justification"
        multiline
        rows={3}
        disabled={disabled}
        value={values.Justification}
        onChange={(_, v) => onChange({ Justification: v ?? '' })}
      />
    </Stack>
  );
};
