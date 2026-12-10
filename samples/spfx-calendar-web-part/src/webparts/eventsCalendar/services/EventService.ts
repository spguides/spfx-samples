import { SPFI } from '@pnp/sp';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import { IEventListItem } from '../models/ICalendarEvent';

export class EventService {
  constructor(private _sp: SPFI) { }

  // Reads only the events that overlap the range the calendar shows
  public async getEvents(listName: string, rangeStart: Date, rangeEnd: Date): Promise<IEventListItem[]> {
    const start = rangeStart.toISOString();
    const end = rangeEnd.toISOString();

    return this._sp.web.lists.getByTitle(listName).items
      .select('Id', 'Title', 'EventDate', 'EndDate', 'Location', 'Category', 'AllDayEvent', 'EventDescription')
      .filter(`EventDate lt datetime'${end}' and EndDate ge datetime'${start}'`)
      .orderBy('EventDate', true)
      .top(500)<IEventListItem[]>();
  }
}
