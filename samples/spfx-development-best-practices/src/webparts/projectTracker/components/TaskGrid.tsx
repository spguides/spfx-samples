import * as React from 'react';
import { DetailsList, DetailsListLayoutMode, IColumn, SelectionMode } from '@fluentui/react/lib/DetailsList';
import * as strings from 'ProjectTrackerWebPartStrings';
import { IProjectTask } from '../models/IProjectTask';

export interface ITaskGridProps {
  tasks: IProjectTask[];
}

const columns: IColumn[] = [
  { key: 'title', name: strings.ColumnTask, fieldName: 'Title', minWidth: 180, isResizable: true },
  { key: 'owner', name: strings.ColumnAssignedTo, fieldName: 'AssignedTo', minWidth: 110 },
  { key: 'status', name: strings.ColumnStatus, fieldName: 'Status', minWidth: 90 },
  { key: 'priority', name: strings.ColumnPriority, fieldName: 'Priority', minWidth: 70 },
  {
    key: 'due', name: strings.ColumnDueDate, fieldName: 'DueDate', minWidth: 90,
    onRender: (item: IProjectTask) => item.DueDate ? new Date(item.DueDate).toLocaleDateString('en-US') : ''
  }
];

const TaskGrid: React.FC<ITaskGridProps> = ({ tasks }) => (
  <DetailsList
    items={tasks}
    columns={columns}
    layoutMode={DetailsListLayoutMode.justified}
    selectionMode={SelectionMode.none}
    compact={true}
  />
);

export default TaskGrid;
