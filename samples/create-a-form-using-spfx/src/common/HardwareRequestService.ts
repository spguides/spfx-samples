import { spfi, SPFx, type SPFI } from '@pnp/sp';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import type { IList } from '@pnp/sp/lists';
import '@pnp/sp/items';
import '@pnp/sp/fields';
import { IHardwareRequest } from './IHardwareRequest';

// Works with a web part context and a form customizer context.
type SPFxContext = Parameters<typeof SPFx>[0];

// Date-only column: send noon UTC so the day never shifts in US time zones.
const toListDate = (d: Date): string => {
  const mm = ('0' + (d.getMonth() + 1)).slice(-2);
  const dd = ('0' + d.getDate()).slice(-2);
  return `${d.getFullYear()}-${mm}-${dd}T12:00:00Z`;
};

const fromListDate = (iso?: string): Date | undefined => {
  if (!iso) {
    return undefined;
  }
  const d = new Date(iso);
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
};

export class HardwareRequestService {
  private _sp: SPFI;

  constructor(context: SPFxContext, private _listTitle: string) {
    this._sp = spfi().using(SPFx(context));
  }

  private get _list(): IList {
    return this._sp.web.lists.getByTitle(this._listTitle);
  }

  // Read the choices from the column itself, so the form matches the list.
  public async getChoices(internalName: string): Promise<string[]> {
    const field = await this._list.fields.getByInternalNameOrTitle(internalName).select('Choices')();
    return field.Choices ?? [];
  }

  public async getRequest(id: number): Promise<IHardwareRequest> {
    const i = await this._list.items.getById(id)
      .select('Title', 'EquipmentType', 'Department', 'NeededBy', 'EstimatedCost', 'Justification')();
    return {
      Title: i.Title ?? '',
      EquipmentType: i.EquipmentType ?? '',
      Department: i.Department ?? '',
      NeededBy: fromListDate(i.NeededBy ?? undefined),
      EstimatedCost: i.EstimatedCost === null || i.EstimatedCost === undefined ? '' : String(i.EstimatedCost),
      Justification: i.Justification ?? ''
    };
  }

  public async createRequest(r: IHardwareRequest): Promise<number> {
    const added = await this._list.items.add(this._toListValues(r));
    return added.Id;
  }

  public async updateRequest(id: number, r: IHardwareRequest): Promise<void> {
    await this._list.items.getById(id).update(this._toListValues(r));
  }

  // Internal column names -> values SharePoint accepts.
  private _toListValues(r: IHardwareRequest): Record<string, unknown> {
    const cost = r.EstimatedCost.trim();
    return {
      Title: r.Title.trim(),
      EquipmentType: r.EquipmentType,
      Department: r.Department,
      NeededBy: r.NeededBy ? toListDate(r.NeededBy) : null,
      EstimatedCost: cost ? Number(cost.replace(/[$,]/g, '')) : null,
      Justification: r.Justification.trim()
    };
  }
}
