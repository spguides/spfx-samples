import * as React from 'react';
import * as strings from 'ProjectTrackerWebPartStrings';
import styles from './ProjectTracker.module.scss';
import { IProjectTrackerProps } from './IProjectTrackerProps';
import { ProjectTaskService } from '../services/ProjectTaskService';

// Loaded only when the user asks for the full list (separate task-grid chunk)
const TaskGrid = React.lazy(() => import(/* webpackChunkName: 'task-grid' */ './TaskGrid'));

const ProjectTracker: React.FC<IProjectTrackerProps> = (props) => {
  const { listTitle, tasks, errorMessage } = props;
  const [showGrid, setShowGrid] = React.useState<boolean>(false);

  if (errorMessage) {
    return <div className={styles.error} role="alert">{errorMessage}</div>;
  }

  const summary = ProjectTaskService.summarize(tasks, new Date());

  return (
    <section className={styles.projectTracker}>
      <h2 className={styles.title}>{listTitle}</h2>
      <div className={styles.cards}>
        <div className={styles.card}><span>{summary.total}</span>{strings.TotalLabel}</div>
        <div className={styles.card}><span>{summary.inProgress}</span>{strings.InProgressLabel}</div>
        <div className={styles.card}><span>{summary.completed}</span>{strings.CompletedLabel}</div>
        <div className={`${styles.card} ${styles.overdue}`}><span>{summary.overdue}</span>{strings.OverdueLabel}</div>
      </div>
      <button className={styles.button} onClick={() => setShowGrid(!showGrid)}>
        {showGrid ? strings.HideTasksButton : strings.ShowTasksButton}
      </button>
      {showGrid && (
        <React.Suspense fallback={<div>{strings.LoadingLabel}</div>}>
          <TaskGrid tasks={tasks} />
        </React.Suspense>
      )}
    </section>
  );
};

export default ProjectTracker;
