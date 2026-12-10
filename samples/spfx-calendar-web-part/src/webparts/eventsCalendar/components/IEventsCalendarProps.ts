import { SPFI } from '@pnp/sp';

export interface IEventsCalendarProps {
  sp: SPFI;
  listName: string;   // from the property pane
  timeZone: string;   // IANA name, for example America/New_York
  title: string;
}
