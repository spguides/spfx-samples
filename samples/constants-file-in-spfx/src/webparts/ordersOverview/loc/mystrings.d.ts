declare interface IOrdersOverviewWebPartStrings {
  PropertyPaneDescription: string;
  DisplayGroupName: string;
  HeadingFieldLabel: string;
  StatusFieldLabel: string;
  AllStatuses: string;
  Loading: string;
  LoadError: string;
  NoOrders: string;
  Showing: string;
  EmptyValue: string;
  ColOrder: string;
  ColCustomer: string;
  ColDate: string;
  ColStatus: string;
  ColTotal: string;
}

declare module 'OrdersOverviewWebPartStrings' {
  const strings: IOrdersOverviewWebPartStrings;
  export = strings;
}
