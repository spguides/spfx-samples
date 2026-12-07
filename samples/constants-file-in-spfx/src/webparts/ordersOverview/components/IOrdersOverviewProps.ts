import { OrdersService } from '../../../common/OrdersService';
import { OrderStatus } from '../../../common/constants';

export interface IOrdersOverviewProps {
  heading: string;
  status: OrderStatus | '';
  service: OrdersService;
}
