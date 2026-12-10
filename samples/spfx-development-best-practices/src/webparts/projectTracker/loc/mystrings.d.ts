declare interface IProjectTrackerWebPartStrings {
  PropertyPaneDescription: string;
  DataGroupName: string;
  ListTitleFieldLabel: string;
  MaxItemsFieldLabel: string;
  ListTitleRequired: string;
  ListNotFound: string;
  MaxItemsRange: string;
  TotalLabel: string;
  InProgressLabel: string;
  CompletedLabel: string;
  OverdueLabel: string;
  ShowTasksButton: string;
  HideTasksButton: string;
  LoadingLabel: string;
  ColumnTask: string;
  ColumnAssignedTo: string;
  ColumnStatus: string;
  ColumnPriority: string;
  ColumnDueDate: string;
}

declare module 'ProjectTrackerWebPartStrings' {
  const strings: IProjectTrackerWebPartStrings;
  export = strings;
}
