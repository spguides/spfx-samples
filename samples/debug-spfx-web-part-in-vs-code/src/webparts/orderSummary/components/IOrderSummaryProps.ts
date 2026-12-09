import { IOrderSummary } from '../services/OrderService';

export interface IOrderSummaryProps {
  listTitle: string;
  summary?: IOrderSummary;
  errorMessage?: string;
}
