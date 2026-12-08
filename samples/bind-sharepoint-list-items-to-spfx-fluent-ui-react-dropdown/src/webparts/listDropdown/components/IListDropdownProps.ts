import { IOrderService } from '../models/IOrderModels';

export interface IListDropdownProps {
  service: IOrderService;
  methodName: string;         // shown in the header so you can see which data method ran
  defaultProductId?: number;  // picked in the property pane
}
