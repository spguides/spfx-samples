import { OrdersFilterService } from '../services/OrdersFilterService';

export interface IFilterOrdersProps {
  service: OrdersFilterService;
  listTitle: string;
  userDisplayName: string;
}
