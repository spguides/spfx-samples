// One request as the form holds it (cost stays text until we save).
export interface IHardwareRequest {
  Title: string;
  EquipmentType: string;
  Department: string;
  NeededBy: Date | undefined;
  EstimatedCost: string;
  Justification: string;
}

export type FormErrors = Partial<Record<keyof IHardwareRequest, string>>;

export const emptyRequest = (): IHardwareRequest => ({
  Title: '',
  EquipmentType: '',
  Department: '',
  NeededBy: undefined,
  EstimatedCost: '',
  Justification: ''
});

const today = (): Date => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};

// Basic required-field and format checks before anything goes to SharePoint.
export function validate(r: IHardwareRequest): FormErrors {
  const errors: FormErrors = {};
  if (!r.Title.trim()) {
    errors.Title = 'Enter a request title.';
  } else if (r.Title.length > 255) {
    errors.Title = 'Keep the title under 255 characters.';
  }
  if (!r.EquipmentType) {
    errors.EquipmentType = 'Pick the equipment type.';
  }
  if (!r.Department) {
    errors.Department = 'Pick your department.';
  }
  if (!r.NeededBy) {
    errors.NeededBy = 'Pick the date you need it by.';
  } else if (r.NeededBy < today()) {
    errors.NeededBy = 'The date can\'t be in the past.';
  }
  if (r.EstimatedCost.trim()) {
    const cost = Number(r.EstimatedCost.replace(/[$,]/g, ''));
    if (isNaN(cost) || cost < 0) {
      errors.EstimatedCost = 'Enter a dollar amount, such as 249.99.';
    } else if (cost > 5000) {
      errors.EstimatedCost = 'Requests over $5,000 go through Purchasing.';
    }
  }
  return errors;
}
