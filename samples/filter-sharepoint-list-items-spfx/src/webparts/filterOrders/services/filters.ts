// OData $filter and CAML builders used by every method in the web part.

// Text values go in single quotes; a quote inside the value is doubled (O'Brien -> O''Brien).
export const odataText = (value: string): string => `'${value.replace(/'/g, "''")}'`;

// Method 1 and 2: Choice + Currency columns.
export function statusFilter(status: string, minTotal?: number): string {
  const parts: string[] = [];
  if (status) {
    parts.push(`OrderStatus eq ${odataText(status)}`);
  }
  if (minTotal !== undefined && !isNaN(minTotal)) {
    parts.push(`OrderTotal ge ${minTotal}`);
  }
  return parts.join(' and ');
}

// Method 3: a Person column is filtered by its user ID (SalesRepId, AuthorId).
export function personFilter(field: 'SalesRep' | 'Author', userId: number): string {
  return `${field}Id eq ${userId}`;
}

// Method 4: a calendar date from the DatePicker -> midnight UTC, without milliseconds.
export function toUtcDay(date: Date, addDays: number = 0): string {
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate() + addDays));
  return utc.toISOString().replace('.000Z', 'Z');
}

// Inclusive end date: everything before midnight of the NEXT day, so 1/15 keeps orders placed at 4 PM on 1/15.
export function dateRangeFilter(field: string, from: Date, to: Date): string {
  return `${field} ge '${toUtcDay(from)}' and ${field} lt '${toUtcDay(to, 1)}'`;
}

// Method 5: the same status + total filter as CAML for renderListDataAsStream.
const xml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function statusCaml(status: string, minTotal?: number, rowLimit: number = 500): string {
  const conditions: string[] = [];
  if (status) {
    conditions.push(`<Eq><FieldRef Name='OrderStatus'/><Value Type='Choice'>${xml(status)}</Value></Eq>`);
  }
  if (minTotal !== undefined && !isNaN(minTotal)) {
    conditions.push(`<Geq><FieldRef Name='OrderTotal'/><Value Type='Currency'>${minTotal}</Value></Geq>`);
  }
  const where: string = conditions.length === 2 ? `<And>${conditions[0]}${conditions[1]}</And>` : conditions[0] || '';
  return '<View><ViewFields>' +
    ['ID', 'Title', 'CustomerName', 'OrderTotal', 'OrderDate', 'OrderStatus', 'SalesRep']
      .map(f => `<FieldRef Name='${f}'/>`).join('') +
    `</ViewFields><Query>${where ? `<Where>${where}</Where>` : ''}` +
    `<OrderBy><FieldRef Name='OrderDate' Ascending='FALSE'/></OrderBy></Query>` +
    `<RowLimit Paged='TRUE'>${rowLimit}</RowLimit></View>`;
}
