// One row of the SharePoint list, as PnPjs returns it
export interface IEventListItem {
  Id: number;
  Title: string;
  EventDate: string;       // Start Time column (ISO date in UTC)
  EndDate?: string;        // End Time column
  Location?: string;
  Category?: string;
  AllDayEvent: boolean;
  EventDescription?: string;
}

// Colors per Category choice (the legend uses the same map)
export const CATEGORY_COLORS: { [category: string]: string } = {
  'Meeting': '#0f6cbd',
  'Training': '#107c10',
  'Company Event': '#8764b8',
  'Holiday': '#d13438'
};

export const DEFAULT_COLOR: string = '#616161';
