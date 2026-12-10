import { Log } from '@microsoft/sp-core-library';
import { WebPartContext } from '@microsoft/sp-webpart-base';
import { spfi, SPFI, SPFx } from '@pnp/sp';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import { IProjectTask, ITaskSummary } from '../models/IProjectTask';

const LOG_SOURCE: string = 'ProjectTaskService';

export class ProjectTaskService {
  private readonly _sp: SPFI;

  constructor(context: WebPartContext) {
    this._sp = spfi().using(SPFx(context));
  }

  public async getTasks(listTitle: string, maxItems: number): Promise<IProjectTask[]> {
    const started: number = Date.now();
    try {
      const tasks: IProjectTask[] = await this._sp.web.lists
        .getByTitle(listTitle)
        .items.select('Id', 'Title', 'Status', 'Priority', 'DueDate', 'AssignedTo', 'Department')
        .orderBy('DueDate', true)
        .top(maxItems)();
      Log.info(LOG_SOURCE, `Loaded ${tasks.length} tasks in ${Date.now() - started} ms`);
      return tasks;
    } catch (error) {
      Log.error(LOG_SOURCE, error as Error);
      throw new Error(`Could not read the "${listTitle}" list.`);
    }
  }

  public async listExists(listTitle: string): Promise<boolean> {
    try {
      await this._sp.web.lists.getByTitle(listTitle).select('Id')();
      return true;
    } catch {
      return false;
    }
  }

  public static summarize(tasks: IProjectTask[], today: Date): ITaskSummary {
    const isOpen = (t: IProjectTask): boolean => t.Status !== 'Completed';
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.Status === 'Completed').length,
      inProgress: tasks.filter(t => t.Status === 'In Progress').length,
      overdue: tasks.filter(t => isOpen(t) && !!t.DueDate && new Date(t.DueDate) < today).length
    };
  }
}
