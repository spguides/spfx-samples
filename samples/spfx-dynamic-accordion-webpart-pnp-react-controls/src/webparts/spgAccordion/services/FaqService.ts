import { SPFI } from '@pnp/sp';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import { IFaqItem } from '../models/IFaqItem';

export class FaqService {
  constructor(private _sp: SPFI) {}

  public async getFaqs(listTitle: string, maxItems: number): Promise<IFaqItem[]> {
    return this._sp.web.lists.getByTitle(listTitle).items
      .select('Id', 'Title', 'Answer', 'Category', 'SortOrder')
      .orderBy('SortOrder', true)
      .top(maxItems)();
  }
}
