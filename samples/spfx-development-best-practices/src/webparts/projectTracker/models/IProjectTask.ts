export interface IProjectTask {
  Id: number;
  Title: string;
  Status: string;
  Priority: string;
  DueDate?: string;
  AssignedTo: string;
  Department: string;
}

export interface ITaskSummary {
  total: number;
  completed: number;
  inProgress: number;
  overdue: number;
}
