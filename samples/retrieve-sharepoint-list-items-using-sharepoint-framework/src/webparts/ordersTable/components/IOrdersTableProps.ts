import { OrdersService } from '../services/OrdersService';

export interface IOrdersTableProps {
  listTitle: string;
  itemLimit: number;
  useRest: boolean;
  service: OrdersService;
}
