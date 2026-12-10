import { IProjectTask } from '../models/IProjectTask';

export interface IProjectTrackerProps {
  listTitle: string;
  tasks: IProjectTask[];
  errorMessage: string | undefined;
  isDarkTheme: boolean;
}
