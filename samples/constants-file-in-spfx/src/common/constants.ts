// One place for every fixed value the SPFx solution depends on.
// Change a list or column name here once, not in every component.

/** SharePoint list titles used by this solution. */
export const LISTS = {
  Orders: 'SPGDemo Orders',
  Products: 'SPGDemo Products'
} as const;

/** Internal names of the SPGDemo Orders columns (never the display names). */
export const ORDER_FIELDS = {
  Id: 'Id',
  Title: 'Title',
  Customer: 'CustomerName',
  Quantity: 'Quantity',
  Total: 'OrderTotal',
  OrderDate: 'OrderDate',
  Status: 'OrderStatus',
  Paid: 'Paid'
} as const;

/** 'Id' | 'Title' | 'CustomerName' | ... built from the object above. */
export type OrderField = typeof ORDER_FIELDS[keyof typeof ORDER_FIELDS];

/** Columns the web part asks SharePoint for ($select). */
export const ORDER_SELECT: readonly OrderField[] = [
  ORDER_FIELDS.Id,
  ORDER_FIELDS.Title,
  ORDER_FIELDS.Customer,
  ORDER_FIELDS.Quantity,
  ORDER_FIELDS.Total,
  ORDER_FIELDS.OrderDate,
  ORDER_FIELDS.Status,
  ORDER_FIELDS.Paid
];

/** Choice values of the Order Status column, exactly as stored in SharePoint. */
export const ORDER_STATUS = {
  New: 'New',
  Processing: 'Processing',
  Shipped: 'Shipped',
  Delivered: 'Delivered'
} as const;

export type OrderStatus = typeof ORDER_STATUS[keyof typeof ORDER_STATUS];

/** The same values as an array, for dropdowns (SPFx compiles to ES5, so no Object.values). */
export const ORDER_STATUSES: readonly OrderStatus[] = [
  ORDER_STATUS.New,
  ORDER_STATUS.Processing,
  ORDER_STATUS.Shipped,
  ORDER_STATUS.Delivered
];

/** How many orders one page shows ($top). */
export const PAGE_SIZE = 10;

/** US date and money formats for the table. */
export const LOCALE = 'en-US';
export const DATE_FORMAT: Readonly<Intl.DateTimeFormatOptions> = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'America/Los_Angeles'
};
export const CURRENCY_FORMAT: Readonly<Intl.NumberFormatOptions> = {
  style: 'currency',
  currency: 'USD'
};

/** Developer-facing log messages (people-facing text lives in loc/en-us.js). */
export const MESSAGES = {
  LogPrefix: '[spg-constants]',
  LoadFailed: 'Could not read the orders list.'
} as const;
