import type { IOrderHealth } from '../services/OrderHealthService';

export interface IOrderHealthProps {
  listTitle: string;
  health: IOrderHealth | undefined;
  errorMessage: string | undefined;
}
